import { Project, Workspace } from "@yarnpkg/core";
import { Maybe } from "@ojkelly/yarn-build-shared/src/types/index.js";
import { DisplayFormatType } from "../index.js";
import { displayDependencies } from "./dependencies/index.js";
import { displayName } from "./displayName.js";

interface DisplayWorkspaceProps {
  workspace: Workspace;
  project: Project;
  padding?: number;
  parent?: Maybe<string>;
  parents: string[];
  format: DisplayFormatType;
}

export const displayWorkspace = ({
  format,
  workspace,
  project,
  parents,
  padding = 0,
  parent,
}: DisplayWorkspaceProps): void => {
  displayName({ workspace, padding, format });
  displayDependencies({ parents, workspace, project, padding, parent, format });
};
