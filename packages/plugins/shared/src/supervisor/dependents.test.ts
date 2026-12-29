import { describe, expect, it } from "vitest";
import { Workspace } from "@yarnpkg/core";
import type { Descriptor, Project } from "@yarnpkg/core";
import { WorkspaceDependents } from "./dependents.js";

type Deps = { dependencies?: string[]; devDependencies?: string[] };

// Workspaces whose dependencies resolve by name. They are given Yarn's own
// getRecursiveWorkspaceDependents so the index can be compared against it.
const fakeProject = (packages: Record<string, Deps>) => {
  const project = {
    workspaces: [] as Workspace[],
    tryWorkspaceByDescriptor: (descriptor: Descriptor) =>
      project.workspaces.find((w) => w.relativeCwd === descriptor.name) ?? null,
  };

  for (const [name, deps] of Object.entries(packages)) {
    const scopes = new Map(
      (["dependencies", "devDependencies", "peerDependencies"] as const).map(
        (type) => [
          type,
          new Map(
            (type === "peerDependencies" ? [] : (deps[type] ?? [])).map(
              (dep) => [dep, { name: dep } as Descriptor],
            ),
          ),
        ],
      ),
    );

    project.workspaces.push({
      project,
      relativeCwd: name,
      anchoredLocator: {
        scope: null,
        name,
        reference: "workspace:",
        identHash: name,
        locatorHash: name,
      },
      manifest: {
        ...Object.fromEntries(scopes),
        getForScope: (type: "dependencies") => scopes.get(type),
      },
      getRecursiveWorkspaceDependents:
        Workspace.prototype.getRecursiveWorkspaceDependents,
    } as unknown as Workspace);
  }

  const ws = (name: string) =>
    project.workspaces.find((w) => w.relativeCwd === name)!;

  return { project: project as unknown as Project, ws };
};

const names = (set: ReadonlySet<Workspace>) =>
  [...set].map((w) => w.relativeCwd).sort();

describe("WorkspaceDependents", () => {
  const { project, ws } = fakeProject({
    lib: {},
    util: { dependencies: ["lib"] },
    tool: { devDependencies: ["util"] },
    app: { dependencies: ["util", "left-pad"], devDependencies: ["tool"] },
    other: {},
  });
  const dependents = new WorkspaceDependents(project);

  it("finds direct and indirect dependents through both dependency types", () => {
    expect(names(dependents.get(ws("lib")))).toEqual(["app", "tool", "util"]);
    expect(names(dependents.get(ws("tool")))).toEqual(["app"]);
    expect(names(dependents.get(ws("other")))).toEqual([]);
  });

  it("matches Yarn's getRecursiveWorkspaceDependents for every workspace", () => {
    for (const workspace of project.workspaces) {
      expect(names(dependents.get(workspace))).toEqual(
        names(workspace.getRecursiveWorkspaceDependents()),
      );
    }
  });

  it("includes a workspace in its own dependents only when it is in a cycle", () => {
    const cyclic = fakeProject({
      a: { dependencies: ["b"] },
      b: { dependencies: ["a"] },
      c: { dependencies: ["a"] },
    });
    const index = new WorkspaceDependents(cyclic.project);

    expect(names(index.get(cyclic.ws("a")))).toEqual(["a", "b", "c"]);
    expect(names(index.get(cyclic.ws("c")))).toEqual([]);
    expect(names(index.get(cyclic.ws("a")))).toEqual(
      names(cyclic.ws("a").getRecursiveWorkspaceDependents()),
    );
  });
});
