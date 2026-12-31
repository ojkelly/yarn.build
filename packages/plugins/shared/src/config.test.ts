import { describe, it, expect, afterEach, vi } from "vitest";
import fs from "fs";
import os from "os";
import path from "path";
import type { Configuration } from "@yarnpkg/core";
import { npath } from "@yarnpkg/fslib";
import { GetPluginConfiguration } from "./config.js";

const tempDirs: string[] = [];

afterEach(() => {
  vi.restoreAllMocks();

  for (const dir of tempDirs.splice(0)) {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

const DEFAULTS = {
  folders: { input: ".", output: null },
  exclude: [],
  bail: true,
};

// Load the plugin configuration for a project whose .yarnbuildrc.yml holds
// `content`, or which has no such file when `content` is undefined.
const load = async (content?: string) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "yarn-build-config-"));

  tempDirs.push(dir);

  if (typeof content === "string") {
    fs.writeFileSync(path.join(dir, ".yarnbuildrc.yml"), content);
  }

  return GetPluginConfiguration({
    projectCwd: npath.toPortablePath(dir),
  } as unknown as Configuration);
};

describe("GetPluginConfiguration", () => {
  it("returns the defaults when there is no file", async () => {
    expect(await load()).toStrictEqual(DEFAULTS);
  });

  it("returns the defaults for an empty file without warning", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

    expect(await load("")).toStrictEqual(DEFAULTS);
    expect(warn).not.toHaveBeenCalled();
  });

  it("keeps a file containing only bail", async () => {
    expect(await load("bail: false\n")).toStrictEqual({
      ...DEFAULTS,
      bail: false,
    });
  });

  it("keeps a file containing only folders", async () => {
    expect(
      await load("folders:\n  input: src\n  output: dist\n"),
    ).toStrictEqual({
      ...DEFAULTS,
      folders: { input: "src", output: "dist" },
    });
  });

  it("merges a nested partial with the default folders", async () => {
    expect(await load("folders:\n  output: [dist, lib]\n")).toStrictEqual({
      ...DEFAULTS,
      folders: { input: ".", output: ["dist", "lib"] },
    });
  });

  it("keeps a file containing only exclude", async () => {
    expect(
      await load("exclude:\n  - packages/legacy/*\n  - '@internal/*'\n"),
    ).toStrictEqual({
      ...DEFAULTS,
      exclude: ["packages/legacy/*", "@internal/*"],
    });
  });

  it.each(["hideYarnBuildBadge: true\n", "ignoreFile: .bundleignore\n"])(
    "warns about the removed key in %j and uses the defaults",
    async (content) => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

      expect(await load(`bail: false\n${content}`)).toStrictEqual(DEFAULTS);
      expect(warn).toHaveBeenCalledTimes(1);
      expect(warn.mock.calls[0][0]).toMatch(content.split(":")[0]);
    },
  );

  it("warns with a readable message for a wrongly typed value", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

    expect(await load("bail: sometimes\n")).toStrictEqual(DEFAULTS);
    expect(warn).toHaveBeenCalledTimes(1);

    const [message] = warn.mock.calls[0];

    expect(typeof message).toBe("string");
    expect(message).toMatch(/\.yarnbuildrc\.yml/);
    expect(message).toMatch(/bail/);
  });
});
