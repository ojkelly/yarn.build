import { Project, Workspace } from "@yarnpkg/core";
import { DisplayFormatType } from "../index.js";
import { displayDependencies } from "./dependencies/index.js";
import { displayName } from "./displayName.js";

interface DisplayWorkspaceProps {
  workspace: Workspace;
  project: Project;
  padding?: number;
  parents: string[];
  format: DisplayFormatType;
}

export const displayWorkspace = ({
  format,
  workspace,
  project,
  parents,
  padding = 0,
}: DisplayWorkspaceProps): void => {
  displayName({ workspace, padding, format });
  displayDependencies({ parents, workspace, project, padding, format });
};
