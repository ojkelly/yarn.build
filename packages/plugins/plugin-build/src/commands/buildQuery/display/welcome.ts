import { DisplayFormatType } from "./displayFormatType.js";
import { Workspace } from "@yarnpkg/core";
import { getName } from "../utils/index.js";
import { paddingTop } from "./paddingTop.js";

interface WelcomeProps {
  workspace: Workspace;
  format: DisplayFormatType;
}
export const welcome = ({ workspace, format }: WelcomeProps): void => {
  const name = getName(workspace.manifest.name);

  process.stdout.write(`Build query for package: ${format(name, "bold")}`);
  paddingTop({ padding: 1 });
};
