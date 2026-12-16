import { execFileSync } from "child_process";
import fs from "fs";
import { getAllChildProccess } from "./get-all-child-process.js";

export const terminateProcess = {
  hasBeenTerminated: false,
  callId: 0,
};

export const terminateAllChildProcesses = async (callId = 0): Promise<void> => {
  if (callId !== terminateProcess.callId) {
    return;
  }
  if (terminateProcess.hasBeenTerminated) {
    return;
  }
  const pid = process.pid;
  const childPids = await getAllChildProccess(pid);

  if (childPids.length === 0) {
    terminateProcess.hasBeenTerminated = true;
    return;
  }

  childPids.forEach((pid) => {
    try {
      process.kill(pid, "SIGKILL");
    } catch {
      // Empty on purpose
    }
  });

  const newCallId = terminateProcess.callId + 1;

  terminateProcess.callId = newCallId;

  setTimeout(async () => {
    terminateAllChildProcesses(newCallId);
  }, 50);
};

// The start time identifies a process across re-parenting, and tells a
// reused pid apart. It is undefined where it cannot be read.
type ProcessTable = Array<[pid: number, ppid: number, start?: string]>;

export type ProcessOps = {
  // a synchronous listing of every process, its parent and its start time
  snapshot: () => ProcessTable;
  kill: (pid: number, signal: NodeJS.Signals | 0) => void;
};

// Each line is a pid, a ppid and, if requested, the start time (`lstart`
// contains spaces, so it is the rest of the line).
const parseTable = (text: string): ProcessTable =>
  text.split("\n").flatMap((line): ProcessTable => {
    const [pid, ppid, ...start] = line.trim().split(/\s+/);

    return Number.isInteger(Number(pid)) && Number.isInteger(Number(ppid))
      ? [[Number(pid), Number(ppid), start.join(" ") || undefined]]
      : [];
  });

// One `ps` listing is fastest. BusyBox `ps` has no -A or lstart and lists
// everything by default; /proc is the last resort on Linux.
export const snapshotProcesses = (): ProcessTable => {
  for (const args of [
    ["-A", "-o", "pid=,ppid=,lstart="],
    ["-o", "pid,ppid"],
  ]) {
    try {
      const table = parseTable(
        execFileSync("ps", args, { encoding: "utf8", stdio: "pipe" }),
      );

      if (table.length > 0) {
        return table;
      }
    } catch {
      // try the next form
    }
  }

  try {
    return fs
      .readdirSync("/proc")
      .filter((entry) => /^\d+$/.test(entry))
      .flatMap((entry): ProcessTable => {
        try {
          const stat = fs.readFileSync(`/proc/${entry}/stat`, "utf8");
          // the command name may contain spaces, so read after its ")";
          // fields from there start at 3 (state): 4 is ppid, 22 starttime
          const fields = stat.slice(stat.lastIndexOf(")") + 2).split(" ");

          return [[Number(entry), Number(fields[1]), fields[19]]];
        } catch {
          return [];
        }
      });
  } catch {
    return [];
  }
};

const defaultOps: ProcessOps = {
  snapshot: snapshotProcesses,
  kill: (pid, signal) => process.kill(pid, signal),
};

export const EXIT_CODES: Record<"SIGINT" | "SIGTERM", number> = {
  SIGINT: 130,
  SIGTERM: 143,
};

// Returns each descendant of pid with its start time. Taken in one
// synchronous listing, because once a process exits its children are
// re-parented and can no longer be found from here.
export const getDescendants = (
  pid: number,
  table: ProcessTable,
): Map<number, string | undefined> => {
  const found = new Map<number, string | undefined>();
  let parents = new Set([pid]);

  while (parents.size > 0) {
    const next = new Set<number>();

    for (const [child, parent, start] of table) {
      // a pid seen before must not loop forever
      if (parents.has(parent) && child !== pid && !found.has(child)) {
        found.set(child, start);
        next.add(child);
      }
    }
    parents = next;
  }

  return found;
};

const send = (ops: ProcessOps, pid: number, signal: NodeJS.Signals | 0) => {
  try {
    ops.kill(pid, signal);

    return true;
  } catch {
    // the process has already exited
    return false;
  }
};

// Synchronously forward `signal` to every descendant, then wait up to graceMs
// for them to exit and SIGKILL any left. `force()` ends the wait early.
export const terminateDescendants = ({
  signal,
  graceMs,
  pid = process.pid,
  ops = defaultOps,
  pollMs = 50,
}: {
  signal: NodeJS.Signals;
  graceMs: number;
  pid?: number;
  ops?: ProcessOps;
  pollMs?: number;
}): { force: () => void; done: Promise<void> } => {
  const descendants = getDescendants(pid, ops.snapshot());
  let forced = false;
  let wake: () => void = () => {};

  for (const child of descendants.keys()) {
    send(ops, child, signal);
  }

  const done = (async () => {
    const deadline = Date.now() + graceMs;
    let alive = [...descendants.keys()].filter((child) => send(ops, child, 0));

    while (alive.length > 0 && !forced && Date.now() < deadline) {
      await new Promise<void>((resolve) => {
        wake = resolve;
        setTimeout(resolve, pollMs);
      });
      alive = alive.filter((child) => send(ops, child, 0));
    }

    if (alive.length === 0) {
      return;
    }

    // A pid that exited may have been reused by an unrelated process, so
    // skip a pid whose start time has changed. The parent is not compared,
    // because an orphan is re-parented to init or the nearest subreaper.
    // Without a start time, killing a recorded descendant is preferred.
    const starts = new Map(
      ops.snapshot().map(([child, , start]) => [child, start]),
    );

    for (const child of alive) {
      const before = descendants.get(child);
      const now = starts.get(child);

      if (before === undefined || now === undefined || before === now) {
        send(ops, child, "SIGKILL");
      }
    }
  })();

  return {
    force: () => {
      forced = true;
      wake();
    },
    done,
  };
};

// Register SIGINT and SIGTERM handlers for the length of a run. They are
// prepended so the process tree is captured before other listeners, such as
// Yarn's, kill direct children. The returned function removes them.
export const handleRunSignals = ({
  onSignal,
  flush,
  graceMs = 5000,
  flushTimeoutMs = 2000,
  exit = (code: number) => process.exit(code),
  ops = defaultOps,
}: {
  onSignal: () => void;
  flush: () => Promise<unknown>;
  graceMs?: number;
  flushTimeoutMs?: number;
  exit?: (code: number) => void;
  ops?: ProcessOps;
}): (() => void) => {
  let termination: { force: () => void } | undefined;

  const handler = (signal: NodeJS.Signals) => {
    if (termination) {
      // a second signal skips the grace period
      termination.force();

      return;
    }

    onSignal();

    const current = terminateDescendants({ signal, graceMs, ops });

    termination = current;

    void (async () => {
      try {
        await current.done;
        await Promise.race([
          flush().catch(() => undefined),
          new Promise((resolve) => setTimeout(resolve, flushTimeoutMs).unref()),
        ]);
      } finally {
        exit(signal === "SIGINT" ? EXIT_CODES.SIGINT : EXIT_CODES.SIGTERM);
      }
    })();
  };

  process.prependListener("SIGINT", handler);
  process.prependListener("SIGTERM", handler);

  return () => {
    process.off("SIGINT", handler);
    process.off("SIGTERM", handler);
  };
};
