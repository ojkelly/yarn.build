import { describe, it, expect, afterAll } from "vitest";
import { spawnSync } from "child_process";
import { createRequire } from "module";
import fs from "fs";
import os from "os";
import path from "path";

// Run a copy of build-plugin.js in a temporary tree. util/env.js and
// util/run.js are stubbed so nothing is built and the real bundles and
// .yarn/plugins are never touched; the bundle path points into the temp tree.
const doRoot = path.resolve(import.meta.dirname, "..");
const replacePath = createRequire(path.join(doRoot, "package.json")).resolve(
  "replace",
);
const root = fs.mkdtempSync(path.join(os.tmpdir(), "yarn-build-do-plugin-"));

fs.mkdirSync(path.join(root, "scripts/util"), { recursive: true });
fs.writeFileSync(
  path.join(root, "scripts/build-plugin.js"),
  fs
    .readFileSync(path.join(doRoot, "scripts/build-plugin.js"), "utf8")
    .replace(`require("replace")`, `require(${JSON.stringify(replacePath)})`),
);
fs.writeFileSync(
  path.join(root, "scripts/util/env.js"),
  `module.exports = { repo: { root: ${JSON.stringify(root)} }, pkg: { path: "/pkg", name: "yarn-plugin-x" } };\n`,
);
fs.writeFileSync(
  path.join(root, "scripts/util/run.js"),
  `module.exports = { run: () => {} };\n`,
);

afterAll(() => fs.rmSync(root, { recursive: true, force: true }));

const bundle = path.join(root, "pkg/bundles/@yarnpkg/plugin-x.js");

const buildPlugin = () =>
  spawnSync(process.execPath, [path.join(root, "scripts/build-plugin.js")], {
    encoding: "utf8",
  });

describe("tools/do scripts/build-plugin.js", () => {
  it("patches the bundle and exits 0", () => {
    fs.mkdirSync(path.dirname(bundle), { recursive: true });
    fs.writeFileSync(bundle, `name: "@yarnpkg/plugin-x"; require("node:fs");`);

    const result = buildPlugin();

    expect(result.status).toBe(0);
    expect(fs.readFileSync(bundle, "utf8")).toBe(
      `name: "@yarn.build/plugin-x"; require("fs");`,
    );
  });

  it("exits non-zero with the cause when the bundle cannot be patched", () => {
    fs.rmSync(bundle, { force: true });

    const result = buildPlugin();

    expect(result.status).not.toBe(0);
    expect(result.stderr).toMatch(/ENOENT/);
  });

  it.each(["plugin-all", "plugin-build", "plugin-test"])(
    "%s publishes the bundle that build-plugin writes",
    (plugin) => {
      const manifest = JSON.parse(
        fs.readFileSync(
          path.resolve(doRoot, "../../plugins", plugin, "package.json"),
          "utf8",
        ),
      );

      expect(manifest.publishConfig.main).toBe(
        `./bundles/@yarnpkg/${plugin}.js`,
      );
    },
  );
});
