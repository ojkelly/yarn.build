import { FormatType, Project, Workspace } from "@yarnpkg/core";
import { getWorkspaceName } from "../../../utils/index.js";
import { displayWorkspace } from "../displayWorkspace.js";
import { paddingLeft } from "../../paddingLeft.js";
import { DisplayFormatType } from "../../index.js";

interface DisplayDependencyProps {
  dependency: Workspace;
  project: Project;
  padding?: number;
  parents: string[];
  circular: boolean;
  format: DisplayFormatType;
}

const COLOR = FormatType.NAME;
const ERROR_COLOR = "red";

export const displayDependency = ({
  format,
  circular,
  dependency,
  parents,
  project,
  padding = 0,
}: DisplayDependencyProps): void => {
  if (circular) {
    paddingLeft({ format, padding: padding + 1 });
    process.stdout.write(format(getWorkspaceName(dependency), COLOR));
    process.stdout.write(format(" -> circular dependency", ERROR_COLOR));

    process.stdout.write("\n");

    return;
  }

  displayWorkspace({
    format,
    project,
    parents,
    padding: padding + 1,
    workspace: dependency,
  });
};
