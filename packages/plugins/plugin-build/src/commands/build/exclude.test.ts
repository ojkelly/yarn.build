import { describe, it, expect } from "vitest";
import { matchesWorkspacePattern } from "./index.js";

describe("matchesWorkspacePattern", () => {
  it.each([
    ["@internal/a", "/repo/packages/a", ["@internal/*"], true],
    ["app", "/repo/packages/legacy/app", ["packages/legacy/*"], true],
    ["app", "/repo/packages/app", ["packages/legacy/*"], false],
    ["app", "/repo/packages/app", [], false],
    ["app", "/repo/packages/app", ["lib", "app"], true],
  ])("%s at %s with %j is %s", (ident, cwd, patterns, expected) => {
    expect(matchesWorkspacePattern(ident, cwd, "/repo", patterns)).toBe(
      expected,
    );
  });
});
