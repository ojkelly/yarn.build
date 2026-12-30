import { describe, it, expect } from "vitest";
import { createRequire } from "module";

const { toAsciicast } = createRequire(import.meta.url)("./record-demo.js");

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
      '[3.68,"o","$ "]',
    ]);
  });
});
