import { describe, it, expect, afterAll } from "vitest";
import { spawnSync } from "child_process";
import { createRequire } from "module";
import fs from "fs";
import os from "os";
import path from "path";

// bin/script.js runs scripts from ../scripts relative to itself, so copy it
// into a temporary tree with fixture scripts. cross-spawn is required by
// absolute path because the copy is outside the project's dependency tree.
const doRoot = path.resolve(import.meta.dirname, "..");
const crossSpawn = createRequire(path.join(doRoot, "package.json")).resolve(
  "cross-spawn",
);
const root = fs.mkdtempSync(path.join(os.tmpdir(), "yarn-build-do-"));

fs.mkdirSync(path.join(root, "bin"));
fs.mkdirSync(path.join(root, "scripts/util"), { recursive: true });
fs.writeFileSync(
  path.join(root, "bin/script.js"),
  fs
    .readFileSync(path.join(doRoot, "bin/script.js"), "utf8")
    .replace(
      `require("cross-spawn")`,
      `require(${JSON.stringify(crossSpawn)})`,
    ),
);
fs.copyFileSync(
  path.join(doRoot, "scripts/util/help.js"),
  path.join(root, "scripts/util/help.js"),
);
fs.writeFileSync(
  path.join(root, "scripts/echo-args.js"),
  `console.log(JSON.stringify(process.argv.slice(2)));\n`,
);
fs.writeFileSync(
  path.join(root, "scripts/self-kill.js"),
  `process.kill(process.pid, "SIGKILL");\n`,
);

afterAll(() => fs.rmSync(root, { recursive: true, force: true }));

const runDo = (...args) =>
  spawnSync(process.execPath, [path.join(root, "bin/script.js"), ...args], {
    encoding: "utf8",
  });

describe("tools/do bin/script.js", () => {
  it("reports a script killed with SIGKILL and exits non-zero", () => {
    const result = runDo("self-kill");

    expect(result.stderr).not.toMatch(/ReferenceError/);
    expect(result.stdout).toMatch(/ran out of memory/);
    expect(result.status).toBe(1);
  });

  it("passes only the arguments after the script name to the script", () => {
    const result = runDo("echo-args", "a", "b");

    expect(result.status).toBe(0);
    expect(JSON.parse(result.stdout)).toStrictEqual(["a", "b"]);
  });
});
