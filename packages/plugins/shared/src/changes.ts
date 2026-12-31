import { execFile } from "child_process";
import { promisify } from "util";
import fs from "fs";
import path from "path";
import { Workspace } from "@yarnpkg/core";
import { npath } from "@yarnpkg/fslib";
import { WorkspaceDependents } from "./supervisor/dependents.js";

const execFileAsync = promisify(execFile);

interface Options {
  root: Workspace;
  // Compare this commit with HEAD (committed changes only). When neither
  // commit nor sinceBranch is given, compare with HEAD~1 (the last commit
  // plus uncommitted changes, new files included).
  commit?: string;
  sinceBranch?: string;
}

function getArgs(options: Options): string[] {
  const { commit, sinceBranch } = options;

  if (sinceBranch) {
    return ["diff", "--name-only", `${sinceBranch}...`];
  }

  if (commit) {
    return ["diff", "--name-only", commit, "HEAD", "--"];
  }

  return ["diff", "--name-only", "HEAD~1", "--"];
}

const git = async (cwd: string, args: string[]): Promise<string> => {
  try {
    const { stdout } = await execFileAsync("git", args, { cwd });

    return stdout;
  } catch (err) {
    const stderr = (err as { stderr?: string }).stderr?.trim();

    throw new Error(
      `\`git ${args.join(" ")}\` failed${stderr ? `: ${stderr}` : ""}`,
      { cause: err },
    );
  }
};

// Paths from git are relative to the git root, which may be above the Yarn
// project root. Each changed file is assigned to the deepest workspace that
// contains it, so the root workspace is selected only for files outside the
// other workspaces, and packages/foo-bar/x does not select packages/foo.
export async function GetChangedWorkspaces(
  options: Options,
): Promise<Workspace[]> {
  const projectCwd = npath.fromPortablePath(options.root.project.cwd);
  const gitRoot = (
    await git(projectCwd, ["rev-parse", "--show-toplevel"])
  ).trim();

  if (!options.commit && !options.sinceBranch) {
    try {
      await git(projectCwd, ["rev-parse", "--verify", "--quiet", "HEAD~1"]);
    } catch (err) {
      throw new Error(
        "--changes compares with HEAD~1, which does not exist in a repository with a single commit. Use --since <commit> instead.",
        { cause: err },
      );
    }
  }

  let stdout = await git(projectCwd, getArgs(options));

  // uncommitted changes include new files that git does not track yet
  if (!options.commit && !options.sinceBranch) {
    stdout += await git(projectCwd, [
      "ls-files",
      "--others",
      "--exclude-standard",
      "--full-name",
    ]);
  }

  const files = stdout
    .split("\n")
    .filter((file) => file.length > 0)
    .map((file) => path.join(gitRoot, file));

  const workspaces = options.root.project.workspaces.map((workspace) => ({
    workspace,
    // compare real paths, as git reports the resolved git root
    dir: fs.realpathSync(npath.fromPortablePath(workspace.cwd)),
  }));

  const changedWorkspaces = new Set<Workspace>();

  for (const file of files) {
    let owner: { workspace: Workspace; dir: string } | undefined;

    for (const candidate of workspaces) {
      const contains = file.startsWith(candidate.dir + path.sep);

      if (contains && (!owner || candidate.dir.length > owner.dir.length)) {
        owner = candidate;
      }
    }

    if (owner) {
      changedWorkspaces.add(owner.workspace);
    }
  }

  const allDependents = new Set<Workspace>();
  const dependents = new WorkspaceDependents(options.root.project);

  for (const workspace of changedWorkspaces) {
    allDependents.add(workspace);

    for (const dependent of dependents.get(workspace)) {
      allDependents.add(dependent);
    }
  }

  return Array.from(allDependents);
}
