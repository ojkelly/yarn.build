import { describe, it, expect, vi } from "vitest";
import { context } from "@opentelemetry/api";
import type {
  Configuration,
  Project,
  StreamReport,
  Workspace,
} from "@yarnpkg/core";
import type { PortablePath } from "@yarnpkg/fslib";
import { RunSupervisor, RunSupervisorReporterEvents } from "./index";
import type { YarnBuildConfiguration } from "../config";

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
      continueOnError: false,
      excludeWorkspacePredicate: () => false,
      ignoreDependencies: false,
      failFast: false,
    });

    supervisor.runLog = new Map();
    supervisor.setupRunReporter();

    const graph = supervisor.runGraph;
    const nodes = Object.fromEntries(
      ["a", "b", "c", "d"].map((name) => {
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
  });
});
