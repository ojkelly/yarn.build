import { describe, it, expect, afterAll } from "vitest";
import { spawnSync } from "child_process";
import { createRequire } from "module";
import fs from "fs";
import os from "os";
import path from "path";

// Run a copy of clean-plugin.js in a temporary tree, with util/env.js
// stubbed so it can only remove the temporary bundles folder.
const doRoot = path.resolve(import.meta.dirname, "..");
const fsExtraPath = createRequire(path.join(doRoot, "package.json")).resolve(
  "fs-extra",
);
const root = fs.mkdtempSync(path.join(os.tmpdir(), "yarn-build-do-clean-"));

fs.mkdirSync(path.join(root, "scripts/util"), { recursive: true });
fs.writeFileSync(
  path.join(root, "scripts/clean-plugin.js"),
  fs
    .readFileSync(path.join(doRoot, "scripts/clean-plugin.js"), "utf8")
    .replace(`require("fs-extra")`, `require(${JSON.stringify(fsExtraPath)})`),
);
fs.writeFileSync(
  path.join(root, "scripts/util/env.js"),
  `module.exports = { repo: { root: ${JSON.stringify(root)} }, pkg: { path: "/pkg" } };\n`,
);

const pkg = path.join(root, "pkg");
const bundles = path.join(pkg, "bundles");

afterAll(() => {
  fs.chmodSync(pkg, 0o755);
  fs.rmSync(root, { recursive: true, force: true });
});

const cleanPlugin = () =>
  spawnSync(process.execPath, [path.join(root, "scripts/clean-plugin.js")], {
    encoding: "utf8",
  });

describe("tools/do scripts/clean-plugin.js", () => {
  it("removes the bundles folder and exits 0", () => {
    fs.mkdirSync(path.join(bundles, "@yarnpkg"), { recursive: true });

    const result = cleanPlugin();

    expect(result.status).toBe(0);
    expect(fs.existsSync(bundles)).toBe(false);
  });

  it("exits non-zero with the cause when the folder cannot be removed", () => {
    fs.mkdirSync(path.join(bundles, "@yarnpkg"), { recursive: true });
    fs.chmodSync(pkg, 0o555);

    const result = cleanPlugin();

    fs.chmodSync(pkg, 0o755);
    expect(result.status).not.toBe(0);
    expect(result.stderr).toMatch(/EACCES|EPERM/);
  });
});
