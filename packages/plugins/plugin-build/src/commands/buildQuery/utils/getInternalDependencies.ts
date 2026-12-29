import { Manifest, Project, Workspace } from "@yarnpkg/core";

interface GetInternalDependenciesProps {
  workspace: Workspace;
  project: Project;
}

// Resolve dependencies the same way `yarn build` does: every hard dependency
// type, matched to a workspace by descriptor.
export const getInternalDependencies = ({
  workspace,
  project,
}: GetInternalDependenciesProps): Workspace[] => {
  const internal = new Set<Workspace>();

  for (const dependencyType of Manifest.hardDependencies) {
    for (const descriptor of workspace.manifest
      .getForScope(dependencyType)
      .values()) {
      const dependency = project.tryWorkspaceByDescriptor(descriptor);

      if (dependency !== null) {
        internal.add(dependency);
      }
    }
  }

  return Array.from(internal);
};
