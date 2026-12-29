import { Manifest } from "@yarnpkg/core";
import type { Project, Workspace } from "@yarnpkg/core";

/**
 * The workspaces that depend on each workspace, directly or through others.
 *
 * Gives the same sets as `Workspace.getRecursiveWorkspaceDependents`, which
 * scans every workspace's dependencies for each dependent it finds. Here the
 * dependency lists are read once, and each answer is kept.
 */
export class WorkspaceDependents {
  private readonly direct = new Map<Workspace, Set<Workspace>>();
  private readonly recursive = new Map<Workspace, Set<Workspace>>();

  constructor(project: Project) {
    for (const workspace of project.workspaces) {
      for (const dependencyType of Manifest.hardDependencies) {
        for (const descriptor of workspace.manifest
          .getForScope(dependencyType)
          .values()) {
          const dependency = project.tryWorkspaceByDescriptor(descriptor);

          if (dependency === null) {
            continue;
          }

          const dependents = this.direct.get(dependency) ?? new Set();

          dependents.add(workspace);
          this.direct.set(dependency, dependents);
        }
      }
    }
  }

  // Includes `workspace` itself only when it is part of a cycle.
  get(workspace: Workspace): ReadonlySet<Workspace> {
    const cached = this.recursive.get(workspace);

    if (cached) {
      return cached;
    }

    const found = new Set<Workspace>();
    const pending = [workspace];

    for (let next = pending.pop(); next; next = pending.pop()) {
      for (const dependent of this.direct.get(next) ?? []) {
        if (!found.has(dependent)) {
          found.add(dependent);
          pending.push(dependent);
        }
      }
    }

    this.recursive.set(workspace, found);

    return found;
  }
}
