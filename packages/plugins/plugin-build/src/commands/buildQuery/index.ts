import { BaseCommand, WorkspaceRequiredError } from "@yarnpkg/cli";
import { formatUtils } from "@yarnpkg/core";
import { Configuration, Project } from "@yarnpkg/core";
import { Command, Usage } from "clipanion";
import {
  displayWorkspace,
  paddingTop,
  DisplayFormatType,
  welcome,
} from "./display/index.js";

export default class BuildQuery extends BaseCommand {
  static paths = [[`build`, "query"]];

  static usage: Usage = Command.Usage({
    category: `Build commands`,
    description: `prints the dependency graph for the current package`,
    details: `
          Prints the workspaces the current package depends on, and theirs in
          turn, through the same dependencies and devDependencies that
          \`yarn build\` follows. Circular dependencies are marked.
        `,
  });

  async execute(): Promise<0 | 1> {
    const configuration = await Configuration.find(
      this.context.cwd,
      this.context.plugins,
    );
    const { project, workspace } = await Project.find(
      configuration,
      this.context.cwd,
    );

    if (!workspace) {
      throw new WorkspaceRequiredError(project.cwd, this.context.cwd);
    }
    const format: DisplayFormatType = (string: string, color: string) => {
      return formatUtils.pretty(configuration, string, color);
    };

    paddingTop({ padding: 1 });
    welcome({ workspace, format });
    displayWorkspace({ parents: [], workspace, project, format });
    paddingTop({ padding: 2 });

    return 0;
  }
}
