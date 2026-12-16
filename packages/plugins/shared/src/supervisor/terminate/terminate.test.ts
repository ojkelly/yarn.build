import { describe, it, expect, afterEach } from "vitest";
import { spawn, ChildProcess } from "child_process";
import fs from "fs";
import os from "os";
import path from "path";
import {
  getDescendants,
  handleRunSignals,
  terminateDescendants,
  type ProcessOps,
} from "./terminate.js";

// A fake process table: tree maps a pid to its children; `alive` holds pids
// that have not exited. `exitsOn` lists signals a pid exits on. `parentOf`
// overrides the parent reported for a pid, to model re-parenting, and
// `startOf` overrides its start time, to model a reused pid.
const fakeOps = (
  tree: Record<number, number[]>,
  exitsOn: Record<number, NodeJS.Signals[]> = {},
) => {
  const alive = new Set(Object.values(tree).flat());
  const sent: Array<[number, NodeJS.Signals | 0]> = [];
  const parentOf: Record<number, number> = {};
  const startOf: Record<number, string> = {};
  const ops: ProcessOps = {
    snapshot: () =>
      Object.entries(tree).flatMap(([parent, children]) =>
        children
          .filter((child) => alive.has(child))
          .map((child): [number, number, string] => [
            child,
            parentOf[child] ?? Number(parent),
            startOf[child] ?? `start-${child}`,
          ]),
      ),
    kill: (pid, signal) => {
      if (!alive.has(pid)) {
        throw Object.assign(new Error("ESRCH"), { code: "ESRCH" });
      }
      if (signal === 0) {
        return;
      }
      sent.push([pid, signal]);
      if (signal === "SIGKILL" || exitsOn[pid]?.includes(signal)) {
        alive.delete(pid);
      }
    },
  };

  return { ops, sent, alive, parentOf, startOf };
};

describe("getDescendants", () => {
  it("collects children and grandchildren with their start times", () => {
    expect(
      getDescendants(1, [
        [2, 1, "a"],
        [3, 1],
        [4, 2],
        [5, 4],
        [6, 99],
      ]),
    ).toStrictEqual(
      new Map([
        [2, "a"],
        [3, undefined],
        [4, undefined],
        [5, undefined],
      ]),
    );
  });

  it("stops on a cycle in the table", () => {
    expect(
      getDescendants(1, [
        [2, 1],
        [3, 2],
        [2, 3],
      ]),
    ).toStrictEqual(
      new Map([
        [2, undefined],
        [3, undefined],
      ]),
    );
  });
});

describe("terminateDescendants", () => {
  it("forwards the signal and finishes as soon as all have exited", async () => {
    const { ops, sent } = fakeOps(
      { 1: [2], 2: [3] },
      { 2: ["SIGTERM"], 3: ["SIGTERM"] },
    );
    const start = Date.now();

    await terminateDescendants({
      signal: "SIGTERM",
      graceMs: 5000,
      pid: 1,
      ops,
    }).done;

    expect(Date.now() - start).toBeLessThan(1000);
    expect(sent).toStrictEqual([
      [2, "SIGTERM"],
      [3, "SIGTERM"],
    ]);
  });

  it("SIGKILLs processes still running after the grace period", async () => {
    const { ops, sent, alive } = fakeOps(
      { 1: [2], 2: [3] },
      { 2: ["SIGTERM"] },
    );

    await terminateDescendants({
      signal: "SIGTERM",
      graceMs: 100,
      pid: 1,
      ops,
    }).done;

    expect(sent).toContainEqual([3, "SIGKILL"]);
    expect(alive.size).toBe(0);
  });

  it("force() ends the wait at once", async () => {
    const { ops, sent } = fakeOps({ 1: [2] });
    const start = Date.now();
    const t = terminateDescendants({
      signal: "SIGINT",
      graceMs: 5000,
      pid: 1,
      ops,
    });

    t.force();
    await t.done;

    expect(Date.now() - start).toBeLessThan(1000);
    expect(sent).toStrictEqual([
      [2, "SIGINT"],
      [2, "SIGKILL"],
    ]);
  });

  it("does not SIGKILL a pid now used by an unrelated process", async () => {
    const { ops, sent, startOf } = fakeOps({ 1: [2] });
    const t = terminateDescendants({
      signal: "SIGTERM",
      graceMs: 50,
      pid: 1,
      ops,
    });

    startOf[2] = "later";
    await t.done;

    expect(sent).toStrictEqual([[2, "SIGTERM"]]);
  });

  it("SIGKILLs an orphan re-parented to a subreaper other than pid 1", async () => {
    const { ops, sent, parentOf } = fakeOps(
      { 1: [2], 2: [3] },
      { 2: ["SIGTERM"] },
    );
    const t = terminateDescendants({
      signal: "SIGTERM",
      graceMs: 50,
      pid: 1,
      ops,
    });

    parentOf[3] = 500;
    await t.done;

    expect(sent).toContainEqual([3, "SIGKILL"]);
  });

  it("SIGKILLs a descendant when no start time is available", async () => {
    const { ops, sent } = fakeOps({ 1: [2] });
    const snapshot = ops.snapshot;

    ops.snapshot = () =>
      snapshot().map(([pid, ppid]): [number, number] => [pid, ppid]);

    await terminateDescendants({
      signal: "SIGTERM",
      graceMs: 50,
      pid: 1,
      ops,
    }).done;

    expect(sent).toContainEqual([2, "SIGKILL"]);
  });

  it("ignores processes that have already exited", async () => {
    const { ops, alive } = fakeOps({ 1: [2] });
    const snapshot = ops.snapshot();

    alive.delete(2);
    ops.snapshot = () => snapshot;

    const t = terminateDescendants({
      signal: "SIGINT",
      graceMs: 100,
      pid: 1,
      ops,
    });

    await expect(t.done).resolves.toBeUndefined();
  });
});

describe("handleRunSignals", () => {
  const removers: Array<() => void> = [];

  afterEach(() => {
    for (const remove of removers.splice(0)) {
      remove();
    }
  });

  const setup = (flush: () => Promise<unknown>, graceMs = 5000) => {
    const { ops } = fakeOps({ [process.pid]: [2] });
    const events: string[] = [];
    let resolveExit: (code: number) => void = () => {};
    const exited = new Promise<number>((r) => (resolveExit = r));

    removers.push(
      handleRunSignals({
        onSignal: () => events.push("onSignal"),
        flush,
        graceMs,
        flushTimeoutMs: 50,
        exit: (code) => {
          events.push(`exit ${code}`);
          resolveExit(code);
        },
        ops,
      }),
    );

    return { events, exited };
  };

  it("stops scheduling, flushes and exits 143 on SIGTERM", async () => {
    const { events, exited } = setup(async () => {}, 50);

    process.emit("SIGTERM", "SIGTERM");

    expect(await exited).toBe(143);
    expect(events).toStrictEqual(["onSignal", "exit 143"]);
  });

  it("exits 130 on SIGINT even when the flush never settles", async () => {
    const { exited } = setup(() => new Promise(() => {}), 50);

    process.emit("SIGINT", "SIGINT");

    expect(await exited).toBe(130);
  });

  it("a second signal force-kills without waiting for the grace period", async () => {
    const { events, exited } = setup(async () => {}, 60_000);

    process.emit("SIGINT", "SIGINT");
    process.emit("SIGINT", "SIGINT");

    expect(await exited).toBe(130);
    expect(events).toStrictEqual(["onSignal", "exit 130"]);
  });

  it("removes its listeners", () => {
    const before = process.listenerCount("SIGTERM");

    setup(async () => {});
    expect(process.listenerCount("SIGTERM")).toBe(before + 1);
    removers.pop()?.();
    expect(process.listenerCount("SIGTERM")).toBe(before);
  });
});

const alive = (pid: number) => {
  try {
    process.kill(pid, 0);

    return true;
  } catch {
    return false;
  }
};

describe.skipIf(process.platform === "win32")(
  "terminateDescendants with real processes",
  () => {
    const started: number[] = [];
    let parent: ChildProcess | undefined;
    let dir: string | undefined;

    afterEach(() => {
      for (const pid of [parent?.pid, ...started]) {
        if (pid && alive(pid)) {
          process.kill(pid, "SIGKILL");
        }
      }
      if (dir) {
        fs.rmSync(dir, { recursive: true, force: true });
      }
    });

    it("signals a child and SIGKILLs a grandchild that ignores SIGTERM", async () => {
      dir = fs.mkdtempSync(path.join(os.tmpdir(), "yarn-build-signal-"));
      const grandchild = path.join(dir, "grandchild.cjs");
      const parentScript = path.join(dir, "parent.cjs");

      fs.writeFileSync(
        grandchild,
        `process.on("SIGTERM", () => {});\nconsole.log(process.pid);\nsetInterval(() => {}, 1000);\n`,
      );
      // parent -> sh -> node grandchild, as `yarn run` puts a shell between
      fs.writeFileSync(
        parentScript,
        `const { spawn } = require("child_process");
const c = spawn("sh", ["-c", ${JSON.stringify(`"${process.execPath}" "${grandchild}"; true`)}], { stdio: ["ignore", "inherit", "inherit"] });
console.log(c.pid);
setInterval(() => {}, 1000);
`,
      );

      parent = spawn(process.execPath, [parentScript], {
        stdio: ["ignore", "pipe", "inherit"],
      });

      const pids = await new Promise<number[]>((resolve) => {
        let out = "";

        parent?.stdout?.on("data", (chunk) => {
          out += chunk;
          const lines = out.split("\n").filter(Boolean).map(Number);

          if (lines.length >= 2) {
            resolve(lines);
          }
        });
      });

      started.push(...pids);

      const t = terminateDescendants({
        signal: "SIGTERM",
        graceMs: 300,
        pid: parent.pid,
      });

      await t.done;
      await new Promise((r) => setTimeout(r, 100));

      expect(pids.map(alive)).toStrictEqual([false, false]);
    });
  },
);

// The parent runs handleRunSignals from a copy of this module, then adds a
// SIGTERM listener that kills its direct child at once, as Yarn's pipevp does.
// The grandchild ignores SIGTERM and must still be gone after the parent exits.
describe.skipIf(process.platform === "win32")(
  "handleRunSignals in a real process with a competing listener",
  () => {
    const started: number[] = [];
    let dir: string | undefined;

    afterEach(() => {
      for (const pid of started.splice(0)) {
        if (alive(pid)) {
          process.kill(pid, "SIGKILL");
        }
      }
      if (dir) {
        fs.rmSync(dir, { recursive: true, force: true });
      }
    });

    it("signals the grandchild before the direct child is killed", async () => {
      dir = fs.mkdtempSync(path.join(os.tmpdir(), "yarn-build-signal-"));

      // copy the module and its imports, pointing .js specifiers at .ts so
      // node can run them with type stripping
      for (const file of [
        "terminate.ts",
        "get-all-child-process.ts",
        "get-platform.ts",
      ]) {
        fs.writeFileSync(
          path.join(dir, file.replace(/\.ts$/, ".mts")),
          fs
            .readFileSync(path.join(__dirname, file), "utf8")
            .replace(/(from "\.\/[^"]+)\.js"/g, '$1.mts"'),
        );
      }

      fs.writeFileSync(
        path.join(dir, "grandchild.cjs"),
        `process.on("SIGTERM", () => {});\nconsole.log(process.pid);\nsetInterval(() => {}, 1000);\n`,
      );
      fs.writeFileSync(
        path.join(dir, "child.cjs"),
        `require("child_process").spawn(process.execPath, [${JSON.stringify(path.join(dir, "grandchild.cjs"))}], { stdio: "inherit" });\nconsole.log(process.pid);\nsetInterval(() => {}, 1000);\n`,
      );
      fs.writeFileSync(
        path.join(dir, "parent.mts"),
        `import { spawn } from "child_process";
import { handleRunSignals } from "./terminate.mts";
handleRunSignals({ onSignal: () => {}, flush: async () => {}, graceMs: 300 });
const child = spawn(process.execPath, [${JSON.stringify(path.join(dir, "child.cjs"))}], { stdio: "inherit" });
process.on("SIGTERM", () => child.kill());
console.log(process.pid);
setInterval(() => {}, 1000);
`,
      );

      const parent = spawn(
        process.execPath,
        ["--no-warnings", path.join(dir, "parent.mts")],
        {
          stdio: ["ignore", "pipe", "inherit"],
          // drop Yarn's PnP loader, which cannot load the copied modules
          env: { ...process.env, NODE_OPTIONS: "" },
        },
      );
      const exited = new Promise<number | null>((resolve) =>
        parent.on("exit", (code) => resolve(code)),
      );

      const pids = await new Promise<number[]>((resolve, reject) => {
        let out = "";

        exited.then(() => reject(new Error("parent exited early")));
        parent.stdout?.on("data", (chunk) => {
          out += chunk;
          const lines = out.split("\n").filter(Boolean).map(Number);

          started.push(...lines.filter((pid) => !started.includes(pid)));
          if (lines.length >= 3) {
            resolve(lines);
          }
        });
      });

      process.kill(parent.pid as number, "SIGTERM");

      expect(await exited).toBe(143);
      await new Promise((r) => setTimeout(r, 100));
      expect(pids.map(alive)).toStrictEqual([false, false, false]);
    });
  },
);
