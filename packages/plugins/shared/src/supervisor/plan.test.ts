import { describe, it, expect, vi } from "vitest";
import type {
  Configuration,
  Descriptor,
  Project,
  StreamReport,
  Workspace,
} from "@yarnpkg/core";
import type { PortablePath } from "@yarnpkg/fslib";
import { RunSupervisor } from "./index.js";
import { CyclicDependencyError } from "./graph.js";
import type { YarnBuildConfiguration } from "../config.js";

type FakePackage = { deps?: string[]; script?: boolean };

// Build fake workspaces and a fake project that resolves each dependency
// descriptor to the workspace with the same name.
const fakeProject = (packages: Record<string, FakePackage>) => {
  const workspaces = new Map<string, Workspace>();
  const descriptors = new Map<Descriptor, string>();

  for (const [name, { deps = [], script = true }] of Object.entries(packages)) {
    const depDescriptors = deps.map((dep) => {
      const descriptor = { name: dep } as unknown as Descriptor;

      descriptors.set(descriptor, dep);

      return descriptor;
    });

    workspaces.set(name, {
      cwd: name as PortablePath,
      relativeCwd: name as PortablePath,
      anchoredLocator: { scope: null, name },
      manifest: {
        name: { scope: null, name },
        scripts: new Map(script ? [["build", `build ${name}`]] : []),
        raw: {},
        getForScope: (type: string) =>
          new Map(
            type === "dependencies"
              ? depDescriptors.map((d, i) => [String(i), d])
              : [],
          ),
      },
      getRecursiveWorkspaceDependencies: () => new Set(),
    } as unknown as Workspace);
  }

  const project = {
    topLevelWorkspace: {},
    workspaces: [...workspaces.values()],
    tryWorkspaceByDescriptor: (descriptor: Descriptor) =>
      workspaces.get(descriptors.get(descriptor)!) ?? null,
  } as unknown as Project;

  return { project, ws: (name: string) => workspaces.get(name)! };
};

const makeSupervisor = (
  project: Project,
  { dirty = [], exclude = [] }: { dirty?: string[]; exclude?: string[] } = {},
) => {
  const supervisor = new RunSupervisor({
    project,
    report: {} as StreamReport,
    runCommand: "build",
    cli: async () => 0,
    configuration: {} as Configuration,
    pluginConfiguration: {} as YarnBuildConfiguration,
    dryRun: false,
    ignoreRunCache: false,
    verbose: false,
    concurrency: 1,
    continueOnError: false,
    excludeWorkspacePredicate: (w) => exclude.includes(w.relativeCwd),
    ignoreDependencies: false,
    failFast: false,
  });

  supervisor.runLog = new Map();

  // The file-based cache check is covered in cache.test.ts; here each
  // package's own changes are fixed by the test.
  vi.spyOn(
    supervisor as unknown as {
      checkIfRunIsRequired: (w: Workspace) => Promise<boolean>;
    },
    "checkIfRunIsRequired",
  ).mockImplementation(async (w) => dirty.includes(w.relativeCwd));

  return supervisor;
};

const scheduled = (supervisor: RunSupervisor) =>
  Object.values(supervisor.runGraph.nodes)
    .filter((n) => n.runCallback)
    .map((n) => n.id)
    .sort();

describe("RunSupervisor run planning", () => {
  it("leaves a package with clean dependencies unscheduled", async () => {
    const { project, ws } = fakeProject({ app: { deps: ["lib"] }, lib: {} });
    const supervisor = makeSupervisor(project);

    await supervisor.addRunTarget(ws("app"));

    expect(scheduled(supervisor)).toStrictEqual([]);
  });

  it("reruns a clean package when one of its dependencies is dirty", async () => {
    const { project, ws } = fakeProject({ app: { deps: ["lib"] }, lib: {} });
    const supervisor = makeSupervisor(project, { dirty: ["lib"] });

    await supervisor.addRunTarget(ws("app"));

    expect(scheduled(supervisor)).toStrictEqual(["app", "lib"]);
    expect(supervisor.planCache["app" as PortablePath]).toBe(true);
  });

  it("throws CyclicDependencyError for a cycle found while planning", async () => {
    const { project, ws } = fakeProject({
      a: { deps: ["b"] },
      b: { deps: ["a"] },
    });
    const supervisor = makeSupervisor(project);

    await expect(supervisor.addRunTarget(ws("a"))).rejects.toBeInstanceOf(
      CyclicDependencyError,
    );
  });

  it("ignores dependencies without the run command when detecting cycles", async () => {
    const { project, ws } = fakeProject({
      a: { deps: ["b"] },
      b: { deps: ["a"], script: false },
    });
    const supervisor = makeSupervisor(project, { dirty: ["a"] });

    await supervisor.addRunTarget(ws("a"));

    expect(Object.keys(supervisor.runGraph.nodes)).toStrictEqual(["a"]);
    expect(scheduled(supervisor)).toStrictEqual(["a"]);
  });

  it("skips excluded dependencies", async () => {
    const { project, ws } = fakeProject({ app: { deps: ["lib"] }, lib: {} });
    const supervisor = makeSupervisor(project, {
      dirty: ["lib"],
      exclude: ["lib"],
    });

    await supervisor.addRunTarget(ws("app"));

    expect(Object.keys(supervisor.runGraph.nodes)).toStrictEqual(["app"]);
    expect(scheduled(supervisor)).toStrictEqual([]);
  });

  it("marks every dependent of a dirty package to run next time", async () => {
    const { project, ws } = fakeProject({
      app: { deps: ["util"] },
      util: { deps: ["lib"] },
      lib: {},
      other: {},
    });
    const supervisor = makeSupervisor(project, { dirty: ["lib"] });

    await supervisor.addRunTarget(ws("lib"));

    const marked = [...supervisor.runLog!.entries()]
      .filter(([, entry]) => entry.rerun)
      .map(([key]) => key)
      .sort();

    expect(marked).toStrictEqual(["app#build", "util#build"]);
  });

  it("reports planning progress once the report interval has passed", async () => {
    const { project, ws } = fakeProject({ app: { deps: ["lib"] }, lib: {} });
    const supervisor = makeSupervisor(project, { dirty: ["lib"] });
    const write = vi
      .spyOn(process.stdout, "write")
      .mockImplementation(() => true);
    const now = vi.spyOn(Date, "now").mockReturnValue(1_000);

    await supervisor.setup();
    now.mockReturnValue(7_000);
    await supervisor.addRunTarget(ws("app"));

    expect(write.mock.calls.map(([text]) => text)).toStrictEqual([
      "Planning build: 1 package checked, 1 to run (6.00s)\n",
    ]);

    write.mockRestore();
    now.mockRestore();
  });

  it("does not plan an excluded run target", async () => {
    const { project, ws } = fakeProject({ app: {} });
    const supervisor = makeSupervisor(project, {
      dirty: ["app"],
      exclude: ["app"],
    });

    await supervisor.addRunTarget(ws("app"));

    expect(Object.keys(supervisor.runGraph.nodes)).toStrictEqual([]);
  });
});
