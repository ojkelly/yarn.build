import { Project, Workspace } from "@yarnpkg/core";
import { Maybe } from "@ojkelly/yarn-build-shared/src/types/index.js";
import { getName } from "./getName.js";

export interface GetWorkspaceProps {
  project: Project;
  workspaceName: string;
}

export const getWorkspaceByName = ({
  project,
  workspaceName,
}: GetWorkspaceProps): Maybe<Workspace> => {
  const workspace = project.workspaces.find((value) => {
    const name = getName(value.manifest.name);

    return name === workspaceName;
  });

  return workspace;
};
