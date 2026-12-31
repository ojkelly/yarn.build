import { describe, it, expect, afterEach } from "vitest";
import { execFileSync } from "child_process";
import fs from "fs";
import os from "os";
import path from "path";
import type { Workspace } from "@yarnpkg/core";
import { npath } from "@yarnpkg/fslib";
import { GetChangedWorkspaces } from "./changes.js";

const tempDirs: string[] = [];

afterEach(() => {
  for (const dir of tempDirs.splice(0)) {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

// Signing and hooks are disabled for this temporary repository only.
const git = (cwd: string, ...args: string[]) =>
  execFileSync(
    "git",
    [
      "-c",
      "commit.gpgsign=false",
      "-c",
      "core.hooksPath=/dev/null",
      "-c",
      "user.name=test",
      "-c",
      "user.email=test@example.com",
      "-c",
      "init.defaultBranch=main",
      ...args,
    ],
    { cwd, stdio: "pipe" },
  )
    .toString()
    .trim();

const write = (dir: string, rel: string, content: string) => {
  fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
  fs.writeFileSync(path.join(dir, rel), content);
};

const commitAll = (dir: string, message: string) => {
  git(dir, "add", "-A");
  git(dir, "commit", "-q", "-m", message);
};

// A git repository containing a Yarn project at `projectSubdir` with the
// workspaces `.`, `packages/foo` and `packages/foo-bar`.
const makeRepo = (projectSubdir = ".") => {
  const gitRoot = fs.realpathSync(
    fs.mkdtempSync(path.join(os.tmpdir(), "yarn-build-changes-")),
  );

  tempDirs.push(gitRoot);
  git(gitRoot, "init", "-q");

  const projectRoot = path.join(gitRoot, projectSubdir);
  const workspaces: Workspace[] = [];
  const project = {
    cwd: npath.toPortablePath(projectRoot),
    workspaces,
    tryWorkspaceByDescriptor: () => null,
  };

  for (const rel of [".", "packages/foo", "packages/foo-bar"]) {
    workspaces.push({
      cwd: npath.toPortablePath(path.join(projectRoot, rel)),
      relativeCwd: rel,
      project,
      manifest: { getForScope: () => new Map() },
    } as unknown as Workspace);

    write(projectRoot, path.join(rel, "file.txt"), "1");
  }

  commitAll(gitRoot, "initial");

  return { gitRoot, projectRoot, root: workspaces[0] };
};

const names = (workspaces: Workspace[]) =>
  workspaces.map((w) => w.relativeCwd).sort();

describe("GetChangedWorkspaces", () => {
  it("--changes selects packages changed in the last commit by path segment", async () => {
    const { gitRoot, projectRoot, root } = makeRepo();

    write(projectRoot, "packages/foo-bar/file.txt", "2");
    commitAll(gitRoot, "change foo-bar");

    expect(names(await GetChangedWorkspaces({ root }))).toStrictEqual([
      "packages/foo-bar",
    ]);
  });

  it("--changes includes uncommitted changes", async () => {
    const { gitRoot, projectRoot, root } = makeRepo();

    write(projectRoot, "packages/foo-bar/file.txt", "2");
    commitAll(gitRoot, "change foo-bar");
    write(projectRoot, "packages/foo/file.txt", "2");

    expect(names(await GetChangedWorkspaces({ root }))).toStrictEqual([
      "packages/foo",
      "packages/foo-bar",
    ]);
  });

  it("--changes includes new files git does not track yet, except ignored ones", async () => {
    const { gitRoot, projectRoot, root } = makeRepo("project");

    write(gitRoot, ".gitignore", "ignored.txt\n");
    write(projectRoot, "packages/foo-bar/file.txt", "2");
    commitAll(gitRoot, "change foo-bar");
    write(projectRoot, "packages/foo/new.txt", "1");
    write(projectRoot, "ignored.txt", "1");

    expect(names(await GetChangedWorkspaces({ root }))).toStrictEqual([
      "packages/foo",
      "packages/foo-bar",
    ]);
  });

  it("selects the root workspace only for files outside other workspaces", async () => {
    const { gitRoot, projectRoot, root } = makeRepo();

    write(projectRoot, "file.txt", "2");
    commitAll(gitRoot, "change root");

    expect(names(await GetChangedWorkspaces({ root }))).toStrictEqual(["."]);
  });

  it("resolves paths against the git root when the project is in a subfolder", async () => {
    const { gitRoot, projectRoot, root } = makeRepo("project");

    write(projectRoot, "packages/foo/file.txt", "2");
    write(gitRoot, "outside/file.txt", "2");
    commitAll(gitRoot, "change foo");

    expect(names(await GetChangedWorkspaces({ root }))).toStrictEqual([
      "packages/foo",
    ]);
  });

  it("--since compares the given commit with HEAD, excluding uncommitted changes", async () => {
    const { gitRoot, projectRoot, root } = makeRepo();
    const base = git(gitRoot, "rev-parse", "HEAD");

    write(projectRoot, "packages/foo/file.txt", "2");
    commitAll(gitRoot, "change foo");
    write(projectRoot, "packages/foo-bar/file.txt", "2");
    commitAll(gitRoot, "change foo-bar");
    write(projectRoot, "file.txt", "2");

    expect(
      names(await GetChangedWorkspaces({ root, commit: base })),
    ).toStrictEqual(["packages/foo", "packages/foo-bar"]);
  });

  it("--since-branch compares with the merge base of the branch", async () => {
    const { gitRoot, projectRoot, root } = makeRepo();

    git(gitRoot, "checkout", "-q", "-b", "feature");
    write(projectRoot, "packages/foo/file.txt", "2");
    commitAll(gitRoot, "change foo");

    expect(
      names(await GetChangedWorkspaces({ root, sinceBranch: "main" })),
    ).toStrictEqual(["packages/foo"]);
  });

  it("reports git errors instead of treating them as no changes", async () => {
    const { root } = makeRepo();

    await expect(
      GetChangedWorkspaces({ root, commit: "does-not-exist" }),
    ).rejects.toThrow(/does-not-exist/);
  });

  it("explains that --changes needs a previous commit", async () => {
    const { root } = makeRepo();

    await expect(GetChangedWorkspaces({ root })).rejects.toThrow(/HEAD~1/);
  });
});
