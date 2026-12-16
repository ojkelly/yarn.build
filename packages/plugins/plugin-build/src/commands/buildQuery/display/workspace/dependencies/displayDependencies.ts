import { Project, Workspace } from "@yarnpkg/core";
import {
  getInternalDependencies,
  getName,
} from "@yarn.build/yarn-plugin-build/src/commands/buildQuery/utils/index.js";
import { Maybe } from "@ojkelly/yarn-build-shared/src/types/index.js";
import { displayDependency } from "./displayDependency.js";
import { DisplayFormatType } from "../../index.js";

interface DisplayDependenciesProps {
  workspace: Workspace;
  project: Project;
  padding?: number;
  parents: string[];
  parent?: Maybe<string>;
  format: DisplayFormatType;
}
export const displayDependencies = ({
  format,
  workspace,
  parent,
  parents,
  project,
  padding = 0,
}: DisplayDependenciesProps): void => {
  const dependencies = getInternalDependencies({ workspace, project });

  for (const dependency of dependencies) {
    displayDependency({
      format,
      workspace,
      project,
      padding,
      parent,
      parents,
      current: getName(workspace.manifest.name),
      circular: parent === dependency || parents.includes(dependency),
      dependency,
    });
  }
};
