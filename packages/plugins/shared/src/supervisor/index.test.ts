import { describe, it, expect, vi } from "vitest";
import { context } from "@opentelemetry/api";
import type {
  Configuration,
  Project,
  StreamReport,
  Workspace,
} from "@yarnpkg/core";
import type { PortablePath } from "@yarnpkg/fslib";
import {
  RunSupervisor,
  RunSupervisorReporterEvents,
  type RunCommandCli,
} from "./index.js";
import type { YarnBuildConfiguration } from "../config.js";

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

const fakeWorkspace = (name: string): Workspace =>
  ({
    cwd: name as PortablePath,
    relativeCwd: name as PortablePath,
    anchoredLocator: { scope: null, name },
    manifest: {
      name: { scope: null, name },
      scripts: new Map([["build", `build ${name}`]]),
    },
  }) as unknown as Workspace;

// Build a supervisor whose graph holds one node per name, each wired to
// createRunItem so the real run, fail and skip paths are exercised.
const setupRun = (
  names: string[],
  cli: RunCommandCli,
  continueOnError: boolean,
) => {
  const supervisor = new RunSupervisor({
    project: {} as Project,
    report: {} as StreamReport,
    runCommand: "build",
    cli,
    configuration: {} as Configuration,
    pluginConfiguration: {} as YarnBuildConfiguration,
    dryRun: false,
    ignoreRunCache: false,
    verbose: false,
    concurrency: 4,
    continueOnError,
    excludeWorkspacePredicate: () => false,
    ignoreDependencies: false,
    failFast: false,
  });

  supervisor.runLog = new Map();
  supervisor.setupRunReporter();

  const graph = supervisor.runGraph;
  const nodes = Object.fromEntries(
    names.map((name) => {
      const workspace = fakeWorkspace(name);
      const node = graph.addNode(name);

      supervisor.runReporter.emit(
        RunSupervisorReporterEvents.pending,
        workspace.relativeCwd,
        workspace.anchoredLocator,
        name,
      );
      graph.addRunCallback(node, supervisor.createRunItem(workspace));

      return [name, node];
    }),
  );

  return { supervisor, graph, nodes };
};

describe("RunSupervisor", () => {
  it("cancels dependants of packages skipped after a failure", async () => {
    // a fails while c is still running. When c finishes, b is skipped
    // because of a's failure, and d (which depends on b) must be cancelled
    // or the run never finishes.
    const runs: Record<string, { ms: number; code: number }> = {
      a: { ms: 10, code: 1 },
      c: { ms: 100, code: 0 },
      b: { ms: 0, code: 0 },
      d: { ms: 0, code: 0 },
    };

    const cli = vi.fn(async (_ctx, _command, cwd: PortablePath) => {
      const { ms, code } = runs[cwd];

      await delay(ms);

      return code;
    });

    const { supervisor, graph, nodes } = setupRun(
      ["a", "b", "c", "d"],
      cli,
      false,
    );

    // Planning records each scheduled package with its new checksum and
    // rerun: true (see checkIfRunIsRequired).
    for (const name of ["a", "b", "c", "d"]) {
      supervisor.runLog!.set(`${name}#build`, {
        checksum: `new-${name}`,
        rerun: true,
        command: "build",
      });
    }

    nodes.b.addDependency(nodes.c);
    nodes.d.addDependency(nodes.b);

    const runLog = await Promise.race([
      graph.run(context.active(), [nodes.a, nodes.d]),
      delay(2000).then(() => "timeout" as const),
    ]);

    expect(runLog).not.toBe("timeout");
    expect(runLog).toMatchObject({
      a: { done: true, success: false },
      b: { done: true, success: false },
      c: { done: true, success: true },
      d: { done: true, success: false },
    });
    expect(nodes.d.cancelled).toBe(true);
    expect(cli.mock.calls.map(([, , cwd]) => cwd).sort()).toStrictEqual([
      "a",
      "c",
    ]);

    // Only c built successfully. Everything else, including the skipped b
    // and the cancelled d, must be rebuilt by the next run.
    const rerun = Object.fromEntries(
      ["a", "b", "c", "d"].map((name) => [
        name,
        supervisor.runLog!.get(`${name}#build`)?.rerun,
      ]),
    );

    expect(rerun).toStrictEqual({ a: true, b: true, c: false, d: true });

    // let queued reporter updates finish before reading the totals
    await supervisor.runReport.mutex(() => undefined);

    // the cancelled d did not run, so it is not up to date
    expect(supervisor.getSummaryCounts()).toStrictEqual({
      total: 4,
      upToDate: 0,
      cancelled: 1,
    });
  });

  it("cancels transitive dependants of failed packages when continuing on error", async () => {
    // a exits non-zero and x throws. Their dependants (b, c and y) must be
    // cancelled, the unrelated package u must still run, and the run must
    // end with failures recorded.
    const runs: Record<string, number | Error> = {
      a: 1,
      x: new Error("boom"),
      u: 0,
      b: 0,
      c: 0,
      y: 0,
    };

    const cli = vi.fn(async (_ctx, _command, cwd: PortablePath) => {
      await delay(5);

      const result = runs[cwd];

      if (result instanceof Error) {
        throw result;
      }

      return result;
    });

    const { supervisor, graph, nodes } = setupRun(Object.keys(runs), cli, true);

    nodes.b.addDependency(nodes.a);
    nodes.c.addDependency(nodes.b);
    nodes.y.addDependency(nodes.x);

    const runLog = await Promise.race([
      graph.run(context.active(), [nodes.c, nodes.y, nodes.u]),
      delay(2000).then(() => "timeout" as const),
    ]);

    expect(runLog).not.toBe("timeout");
    expect(runLog).toMatchObject({
      a: { done: true, success: false },
      b: { done: true, success: false },
      c: { done: true, success: false },
      x: { done: true, success: false },
      y: { done: true, success: false },
      u: { done: true, success: true },
    });
    expect(nodes.b.cancelled).toBe(true);
    expect(nodes.c.cancelled).toBe(true);
    expect(nodes.y.cancelled).toBe(true);
    expect(cli.mock.calls.map(([, , cwd]) => cwd).sort()).toStrictEqual([
      "a",
      "u",
      "x",
    ]);
    // supervisor.run() reports success as failCount === 0, and the build
    // command turns a false result into a non-zero exit code.
    expect(supervisor.runReport.failCount).toBe(2);
  });

  it("starts no queued package after an interrupt when continuing on error", async () => {
    // a is running when the signal arrives, then exits. b, which waits on
    // a, must be skipped without starting its script.
    const { supervisor, graph, nodes } = setupRun(
      ["a", "b"],
      vi.fn(async (_ctx, _command, cwd: PortablePath) => {
        if (cwd === "a") {
          (supervisor as unknown as { interrupted: boolean }).interrupted =
            true;
        }

        return 0;
      }),
      true,
    );

    nodes.b.addDependency(nodes.a);

    const runLog = await Promise.race([
      graph.run(context.active(), [nodes.b]),
      delay(2000).then(() => "timeout" as const),
    ]);

    expect(runLog).toMatchObject({
      a: { done: true, success: true },
      b: { done: true, success: false },
    });
    expect(
      (supervisor.cli as ReturnType<typeof vi.fn>).mock.calls.map(
        ([, , cwd]) => cwd,
      ),
    ).toStrictEqual(["a"]);
  });
});
