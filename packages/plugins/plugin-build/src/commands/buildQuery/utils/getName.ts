import { Ident, Workspace } from "@yarnpkg/core";
import { Maybe } from "@ojkelly/yarn-build-shared/src/types/index.js";

export const getName = (value: Maybe<Ident>): string => {
  if (value == null) {
    throw new Error("Invalid name");
  }
  if (value.scope) {
    return `@${value.scope}/${value.name}`;
  }

  return value.name;
};

// A workspace without a name in its manifest is shown by its path.
export const getWorkspaceName = (workspace: Workspace): string =>
  workspace.manifest.name
    ? getName(workspace.manifest.name)
    : workspace.relativeCwd;
