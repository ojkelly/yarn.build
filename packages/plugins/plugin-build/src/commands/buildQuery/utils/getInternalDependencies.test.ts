import { describe, expect, it } from "vitest";
import { Project, Workspace } from "@yarnpkg/core";
import { getInternalDependencies } from "./getInternalDependencies.js";

type Ident = { scope: string | null; name: string };

const ident = (name: string): Ident => ({ scope: null, name });

const fakeWorkspace = ({
  name,
  relativeCwd,
  dependencies = [],
  devDependencies = [],
}: {
  name: string | null;
  relativeCwd: string;
  dependencies?: string[];
  devDependencies?: string[];
}) => {
  const toMap = (names: string[]) =>
    new Map(names.map((dep) => [dep, ident(dep)]));
  const scopes: Record<string, Map<string, Ident>> = {
    dependencies: toMap(dependencies),
    devDependencies: toMap(devDependencies),
  };

  return {
    relativeCwd,
    manifest: {
      name: name === null ? null : ident(name),
      dependencies: scopes.dependencies,
      devDependencies: scopes.devDependencies,
      getForScope: (scope: string) => scopes[scope] ?? new Map(),
    },
  };
};

const fakeProject = (workspaces: ReturnType<typeof fakeWorkspace>[]) => ({
  workspaces,
  tryWorkspaceByDescriptor: (descriptor: Ident) =>
    workspaces.find((ws) => ws.manifest.name?.name === descriptor.name) ?? null,
});

const names = (result: Workspace[]) => result.map((value) => value.relativeCwd);

describe("getInternalDependencies", () => {
  const lib = fakeWorkspace({ name: "lib", relativeCwd: "packages/lib" });
  const tool = fakeWorkspace({ name: "tool", relativeCwd: "packages/tool" });

  it("includes workspaces linked by dependencies and devDependencies, once each", () => {
    const app = fakeWorkspace({
      name: "app",
      relativeCwd: "packages/app",
      dependencies: ["lib", "left-pad"],
      devDependencies: ["tool", "lib"],
    });
    const project = fakeProject([app, lib, tool]);

    const result = getInternalDependencies({
      workspace: app as unknown as Workspace,
      project: project as unknown as Project,
    });

    expect(names(result)).toEqual(["packages/lib", "packages/tool"]);
  });

  it("does not throw when a workspace in the project has no name", () => {
    const root = fakeWorkspace({ name: null, relativeCwd: "." });
    const app = fakeWorkspace({
      name: "app",
      relativeCwd: "packages/app",
      dependencies: ["lib"],
    });
    const project = fakeProject([root, app, lib]);

    const result = getInternalDependencies({
      workspace: app as unknown as Workspace,
      project: project as unknown as Project,
    });

    expect(names(result)).toEqual(["packages/lib"]);
  });
});
