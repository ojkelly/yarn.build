import { describe, it, expect } from "vitest";
import { createRequire } from "module";

const { toAsciicast, stripEofEcho, toBasicColors, splitTrailingEscape } =
  createRequire(import.meta.url)("./record-demo.js");

describe("splitTrailingEscape", () => {
  it.each([
    ["done\r\n", ["done\r\n", ""]],
    ["\u001b[36mtypes", ["\u001b[36mtypes", ""]],
    ["types \u001b[38;2;215", ["types ", "\u001b[38;2;215"]],
    ["types \u001b", ["types ", "\u001b"]],
  ])("splits %j into %j", (input, expected) => {
    expect(splitTrailingEscape(input)).toStrictEqual(expected);
  });
});

describe("toBasicColors", () => {
  it.each([
    ["\u001b[38;2;0;175;175m@acme/types", "\u001b[36m@acme/types"],
    ["\u001b[38;2;215;95;0mDone", "\u001b[33mDone"],
    ["\u001b[38;2;1;2;3mother", "\u001b[38;2;1;2;3mother"],
    ["\u001b[90m[1]\u001b[39m", "\u001b[90m[1]\u001b[39m"],
  ])("turns %j into %j", (input, expected) => {
    expect(toBasicColors(input)).toBe(expected);
  });
});

describe("stripEofEcho", () => {
  it.each([
    ["^D\b\b", ""],
    ["^D\b\b\u001b[?25l[ build ]", "\u001b[?25l[ build ]"],
    ["Done\r\n", "Done\r\n"],
  ])("turns %j into %j", (input, expected) => {
    expect(stripEofEcho(input)).toBe(expected);
  });
});

describe("toAsciicast", () => {
  it("types the command after the prompt, then plays the output at its times", () => {
    const cast = toAsciicast({
      width: 40,
      height: 5,
      prompt: "$ ",
      command: "ab",
      chunks: [
        { time: 0.25, text: "one\r\n" },
        { time: 1, text: "two\r\n" },
      ],
    });

    expect(cast.split("\n")).toStrictEqual([
      '{"version":2,"width":40,"height":5,"env":{"SHELL":"/bin/sh","TERM":"xterm-256color"}}',
      '[0.5,"o","$ "]',
      '[0.56,"o","a"]',
      '[0.62,"o","b"]',
      '[0.68,"o","\\r\\n"]',
      '[0.93,"o","one\\r\\n"]',
      '[1.68,"o","two\\r\\n"]',
      '[2.68,"o","$ "]',
      '[7.68,"o",""]',
    ]);
  });

  it("cuts each pause in the output to one second", () => {
    const cast = toAsciicast({
      width: 40,
      height: 5,
      prompt: "$ ",
      command: "",
      chunks: [
        { time: 3, text: "one\r\n" },
        { time: 3.5, text: "two\r\n" },
        { time: 9, text: "three\r\n" },
      ],
    });

    expect(cast.split("\n").slice(3, 6)).toStrictEqual([
      '[1.56,"o","one\\r\\n"]',
      '[2.06,"o","two\\r\\n"]',
      '[3.06,"o","three\\r\\n"]',
    ]);
  });
});
