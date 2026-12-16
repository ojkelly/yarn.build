import { describe, it, expect, afterEach } from "vitest";
import fs from "fs";
import os from "os";
import path from "path";
import type {
  Configuration,
  Project,
  StreamReport,
  Workspace,
} from "@yarnpkg/core";
import { npath } from "@yarnpkg/fslib";
import { RunSupervisor } from "./index.js";
import type { YarnBuildConfiguration } from "../config.js";

type RunLog = NonNullable<RunSupervisor["runLog"]>;

// Fixed timestamps so mtime changes are explicit and do not depend on sleeping.
const T0 = new Date("2024-01-01T00:00:00Z");
const T1 = new Date("2024-01-02T00:00:00Z");

const tempDirs: string[] = [];

afterEach(() => {
  for (const dir of tempDirs.splice(0)) {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

const makePackage = (files: Record<string, string>): string => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "yarn-build-cache-"));

  tempDirs.push(dir);

  for (const [rel, content] of Object.entries(files)) {
    const abs = path.join(dir, rel);

    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, content);
    fs.utimesSync(abs, T0, T0);
  }

  return dir;
};

const touch = (dir: string, rel: string) =>
  fs.utimesSync(path.join(dir, rel), T1, T1);

const fakeWorkspace = (
  dir: string,
  raw: Record<string, unknown> = {},
): Workspace =>
  ({
    cwd: npath.toPortablePath(dir),
    relativeCwd: "pkg",
    anchoredLocator: { scope: null, name: "pkg" },
    manifest: {
      name: { scope: null, name: "pkg" },
      scripts: new Map([["build", "build"]]),
      raw,
    },
    getRecursiveWorkspaceDependencies: () => new Set(),
  }) as unknown as Workspace;

const makeSupervisor = (runLog: RunLog, ignoreRunCache = false) => {
  const supervisor = new RunSupervisor({
    project: {} as Project,
    report: {} as StreamReport,
    runCommand: "build",
    cli: async () => 0,
    configuration: {} as Configuration,
    pluginConfiguration: {
      folders: { input: ".", output: null },
    } as unknown as YarnBuildConfiguration,
    dryRun: false,
    ignoreRunCache,
    verbose: false,
    concurrency: 1,
    continueOnError: false,
    excludeWorkspacePredicate: () => false,
    ignoreDependencies: false,
    failFast: false,
  });

  supervisor.runLog = runLog;

  return supervisor;
};

const checkIfRunIsRequired = (
  supervisor: RunSupervisor,
  workspace: Workspace,
): Promise<boolean> => supervisor["checkIfRunIsRequired"](workspace);

// Simulate a completed build: compute the checksum for the current state of
// the package and record it as a successful run that needs no rerun.
const recordSuccessfulRun = async (workspace: Workspace): Promise<RunLog> => {
  const runLog: RunLog = new Map();

  await checkIfRunIsRequired(makeSupervisor(runLog), workspace);

  const entry = runLog.get("pkg#build");

  expect(entry?.checksum).toBeTruthy();

  runLog.set("pkg#build", { ...entry!, rerun: false });

  return runLog;
};

describe("RunSupervisor run cache", () => {
  it("does not rerun an unchanged package", async () => {
    const dir = makePackage({ "src/index.ts": "a", "dist/index.js": "a" });
    const workspace = fakeWorkspace(dir, { main: "dist/index.js" });
    const runLog = await recordSuccessfulRun(workspace);

    expect(await checkIfRunIsRequired(makeSupervisor(runLog), workspace)).toBe(
      false,
    );
  });

  it("reruns a package when an input file's mtime changes", async () => {
    const dir = makePackage({ "src/index.ts": "a", "dist/index.js": "a" });
    const workspace = fakeWorkspace(dir, { main: "dist/index.js" });
    const runLog = await recordSuccessfulRun(workspace);

    touch(dir, "src/index.ts");

    expect(await checkIfRunIsRequired(makeSupervisor(runLog), workspace)).toBe(
      true,
    );
  });

  it("reruns a package when a declared output is missing", async () => {
    const dir = makePackage({ "src/index.ts": "a", "dist/index.js": "a" });
    const workspace = fakeWorkspace(dir, { main: "dist/index.js" });
    const runLog = await recordSuccessfulRun(workspace);

    fs.unlinkSync(path.join(dir, "dist/index.js"));

    expect(await checkIfRunIsRequired(makeSupervisor(runLog), workspace)).toBe(
      true,
    );
  });

  it("ignores changes to tsconfig outDir and tsBuildInfo files", async () => {
    const dir = makePackage({
      "tsconfig.json": JSON.stringify({
        compilerOptions: { outDir: "lib", incremental: true },
      }),
      "src/index.ts": "a",
      "lib/index.js": "a",
      "tsconfig.tsbuildinfo": "{}",
    });
    const workspace = fakeWorkspace(dir);
    const runLog = await recordSuccessfulRun(workspace);

    touch(dir, "lib/index.js");
    touch(dir, "tsconfig.tsbuildinfo");

    expect(await checkIfRunIsRequired(makeSupervisor(runLog), workspace)).toBe(
      false,
    );

    // control: a source change in the same package is still detected
    touch(dir, "src/index.ts");

    expect(await checkIfRunIsRequired(makeSupervisor(runLog), workspace)).toBe(
      true,
    );
  });

  it("reruns an unchanged package when ignoreRunCache is set", async () => {
    const dir = makePackage({ "src/index.ts": "a", "dist/index.js": "a" });
    const workspace = fakeWorkspace(dir, { main: "dist/index.js" });
    const runLog = await recordSuccessfulRun(workspace);

    expect(
      await checkIfRunIsRequired(makeSupervisor(runLog, true), workspace),
    ).toBe(true);
  });
});
