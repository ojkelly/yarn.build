import { describe, expect, it } from "vitest";
import stripAnsi from "strip-ansi";
import { Printer, LiveRegion } from "./printer.js";

const grey = (s: string) => `\x1b[90m${s}\x1b[39m`;

const SYNC_START = "\x1b[?2026h";
const SYNC_END = "\x1b[?2026l";
const HIDE_CURSOR = "\x1b[?25l";
const SHOW_CURSOR = "\x1b[?25h";
const ERASE_LINE_END = "\x1b[K";
const ERASE_DOWN = "\x1b[J";

const region = (columns = 20, rows = 10) =>
  new LiveRegion(() => ({ columns, rows }));

describe("LiveRegion", () => {
  it("draws the first frame in one synchronized write and hides the cursor", () => {
    expect(region().render("a\nb\n")).toBe(
      `${SYNC_START}${HIDE_CURSOR}\r` +
        `a${ERASE_LINE_END}\r\n` +
        `b${ERASE_LINE_END}\r\n` +
        SYNC_END,
    );
  });

  it("writes nothing when the frame has not changed", () => {
    const live = region();

    live.render("a\nb\n");

    expect(live.render("a\nb\n")).toBe("");
  });

  it("rewrites only the rows that changed", () => {
    const live = region();

    live.render("head\none\ntwo\nfoot\n");

    expect(live.render("head\nONE\ntwo\nFOOT\n")).toBe(
      `${SYNC_START}\x1b[4A\r` +
        `\r\n` +
        `ONE${ERASE_LINE_END}\r\n` +
        `\r\n` +
        `FOOT${ERASE_LINE_END}\r\n` +
        SYNC_END,
    );
  });

  it("erases rows left over when the frame shrinks", () => {
    const live = region();

    live.render("a\nb\nc\n");

    expect(live.render("a\n")).toBe(
      `${SYNC_START}\x1b[3A\r\r\n${ERASE_DOWN}${SYNC_END}`,
    );
  });

  it("redraws every row after the terminal width changes", () => {
    let columns = 20;
    const live = new LiveRegion(() => ({ columns, rows: 10 }));

    live.render("a\nb\n");
    columns = 30;

    expect(live.render("a\nb\n")).toBe(
      `${SYNC_START}\x1b[2A\r${ERASE_DOWN}` +
        `a${ERASE_LINE_END}\r\n` +
        `b${ERASE_LINE_END}\r\n` +
        SYNC_END,
    );
  });

  // a row as wide as the terminal would wrap, and erasing to the end of a
  // full-width row removes its last character on xterm-style terminals
  it("cuts rows to one less than the terminal width", () => {
    const frame = stripAnsi(region(5).render(`${grey("abcdefgh")}\n`));

    expect(frame).toBe(`\rabcd\r\n`);
  });

  it("keeps the frame one row shorter than the terminal", () => {
    const frame = stripAnsi(region(20, 3).render("1\n2\n3\n4\n"));

    expect(frame).toBe(`\r1\r\n2\r\n`);
  });

  it("clears the region and shows the cursor", () => {
    const live = region();

    live.render("a\nb\n");

    expect(live.clear()).toBe(
      `${SYNC_START}\x1b[2A\r${ERASE_DOWN}${SHOW_CURSOR}${SYNC_END}`,
    );
    expect(live.render("a\n")).toBe(
      `${SYNC_START}${HIDE_CURSOR}\ra${ERASE_LINE_END}\r\n${SYNC_END}`,
    );
  });

  it("clears nothing before the first frame", () => {
    expect(region().clear()).toBe("");
  });
});

describe("Printer.progressLine", () => {
  const parts = {
    index: grey("[1]"),
    name: "@scope/app",
    at: grey("@"),
    path: "packages/app",
    runScript: "(build)",
    time: "2s",
  };

  it("keeps a line that fits on one line", () => {
    expect(stripAnsi(Printer.progressLine({ ...parts, columns: 80 }))).toBe(
      "[1] @scope/app@packages/app (build) 2s\n",
    );
  });

  it("splits over two lines, aligned under the name", () => {
    expect(
      stripAnsi(Printer.progressLine({ ...parts, columns: 30 })).split("\n"),
    ).toEqual(["[1] @scope/app@packages/app", "    (build) 2s", ""]);
  });

  it("splits over three lines, each ending in a newline and within the width", () => {
    const lines = stripAnsi(
      Printer.progressLine({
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

  it("wraps a long script and the time over as many lines as they need", () => {
    const lines = stripAnsi(
      Printer.progressLine({
        ...parts,
        runScript: "(tsc --build --force)",
        columns: 30,
      }),
    ).split("\n");

    expect(lines).toEqual([
      "[1] @scope/app@packages/app",
      "    (tsc --build --force) 2s",
      "",
    ]);

    expect(
      stripAnsi(
        Printer.progressLine({
          ...parts,
          runScript: "(tsc --build --force)",
          columns: 16,
        }),
      ).split("\n"),
    ).toEqual([
      "[1] packages/app",
      "    @scope/app",
      "    (tsc --build",
      "     --force) 2s",
      "",
    ]);
  });

  it("moves a double-width character that would straddle the edge to the next line", () => {
    // ド would take columns 10 and 11 of a 10-column line
    expect(
      stripAnsi(
        Printer.progressLine({ ...parts, runScript: "(ビルド)", columns: 10 }),
      ).split("\n"),
    ).toEqual(["[1] packag", "    @scope", "    (ビル", "    ド) 2s", ""]);
  });
});

describe("Printer.progressFrame", () => {
  const slots = Array.from({ length: 32 }, (_, i) =>
    i === 0 ? "[1] app (build) 2s\n" : `[${i + 1}] IDLE\n`,
  ).join("");

  it("drops idle slots so the run count stays in a 24-row terminal", () => {
    const lines = Printer.progressFrame({
      header: "header\n",
      slots,
      footer: "1:0/3 2s\n",
      rows: 24,
    }).split("\n");

    expect(lines).toHaveLength(24);
    expect(lines.slice(0, 2)).toEqual(["header", "[1] app (build) 2s"]);
    expect(lines.slice(-3)).toEqual(["[21] IDLE", "1:0/3 2s", ""]);
  });

  it("keeps every slot when the frame fits", () => {
    expect(
      Printer.progressFrame({
        header: "header\n",
        slots: "[1] IDLE\n[2] IDLE\n",
        footer: "",
        rows: 24,
      }),
    ).toBe("header\n[1] IDLE\n[2] IDLE\n");
  });
});

describe("Printer.planningStatus", () => {
  it("states the command, the packages checked and to run, and the time", () => {
    expect(
      Printer.planningStatus({
        command: "build",
        checked: 40,
        toRun: 12,
        time: "2.31s",
      }),
    ).toBe("Planning build: 40 packages checked, 12 to run (2.31s)\n");
  });

  it("counts a single package in the singular", () => {
    expect(
      Printer.planningStatus({
        command: "test",
        checked: 1,
        toRun: 0,
        time: "0.10s",
      }),
    ).toBe("Planning test: 1 package checked, 0 to run (0.10s)\n");
  });
});
