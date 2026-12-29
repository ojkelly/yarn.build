import { Project, Workspace } from "@yarnpkg/core";
import { getInternalDependencies } from "../../../utils/index.js";
import { displayDependency } from "./displayDependency.js";
import { DisplayFormatType } from "../../index.js";

interface DisplayDependenciesProps {
  workspace: Workspace;
  project: Project;
  padding?: number;
  // relativeCwd of every workspace above this one in the tree
  parents: string[];
  format: DisplayFormatType;
}
export const displayDependencies = ({
  format,
  workspace,
  parents,
  project,
  padding = 0,
}: DisplayDependenciesProps): void => {
  const ancestors = [...parents, workspace.relativeCwd];

  for (const dependency of getInternalDependencies({ workspace, project })) {
    displayDependency({
      format,
      project,
      padding,
      parents: ancestors,
      circular: ancestors.includes(dependency.relativeCwd),
      dependency,
    });
  }
};
