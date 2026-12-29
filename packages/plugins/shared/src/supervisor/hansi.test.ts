import { afterEach, describe, expect, it, vi } from "vitest";
import stripAnsi from "strip-ansi";
import { Hansi } from "./hansi.js";

const grey = (s: string) => `\x1b[90m${s}\x1b[39m`;

describe("Hansi.linesRequired", () => {
  it.each([
    ["", 10, 0],
    ["abc\n", 10, 1],
    ["ab\ncd\n", 10, 2],
    ["x".repeat(10) + "\n", 10, 1],
    ["x".repeat(25) + "\n", 10, 3],
    [grey("abc") + "\n", 10, 1],
    // six double-width characters take 12 columns
    ["界".repeat(6) + "\n", 10, 2],
  ])("%j at width %i takes %i lines", (content, width, lines) => {
    expect(Hansi.linesRequired(content, width)).toBe(lines);
  });
});

describe("Hansi.cursorUp", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  // terminals treat a count of 0 as 1
  it("writes nothing for zero lines", () => {
    const write = vi
      .spyOn(process.stdout, "write")
      .mockImplementation(() => true);

    Hansi.cursorUp(0);

    expect(write).not.toHaveBeenCalled();
  });
});

describe("Hansi.progressLine", () => {
  const parts = {
    index: grey("[1]"),
    name: "@scope/app",
    at: grey("@"),
    path: "packages/app",
    runScript: "(build)",
    time: "2s",
  };

  it("keeps a line that fits on one line", () => {
    expect(stripAnsi(Hansi.progressLine({ ...parts, columns: 80 }))).toBe(
      "[1] @scope/app@packages/app (build) 2s\n",
    );
  });

  it("splits over two lines, aligned under the name", () => {
    expect(
      stripAnsi(Hansi.progressLine({ ...parts, columns: 30 })).split("\n"),
    ).toEqual(["[1] @scope/app@packages/app", "    (build) 2s", ""]);
  });

  it("splits over three lines, each ending in a newline and within the width", () => {
    const lines = stripAnsi(
      Hansi.progressLine({
        ...parts,
        path: "packages/a/very/long/path/to/app",
        columns: 20,
      }),
    ).split("\n");

    expect(lines).toEqual([
      "[1] packages/a/very/",
      "    @scope/app",
      "    (build) 2s",
      "",
    ]);
  });
});
