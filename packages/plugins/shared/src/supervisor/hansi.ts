/**
 * (H)elper for (A)NSI.
 */
import stripAnsi from "strip-ansi";
import sliceAnsi from "slice-ansi";
import stringWidth from "string-width";

const ESC = `\x1b`;
const CSI = ESC + `[`;

export class Hansi {
  static pad(lines = 1): void {
    for (let i = 0; i < lines; i++) {
      process.stdout.write(`\n`);
    }
    Hansi.cursorUp(lines);
  }

  static cursorUp(lines = 1): void {
    // terminals treat a count of 0 as 1
    if (lines <= 0) {
      return;
    }
    process.stdout.write(CSI + `${lines}A`);
  }

  static clearScreenDown(): void {
    process.stdout.write(CSI + `J`);
  }

  // Terminal rows `content` occupies at `width` columns, counting
  // double-width characters as two columns.
  static linesRequired(content: string, width: number): number {
    const lines = stripAnsi(content).split(`\n`);
    // the text after the last newline is on the row the cursor is on
    const last = lines.pop() ?? ``;
    const rows = (line: string) =>
      Math.max(1, Math.ceil(stringWidth(line) / width));

    return (
      lines.reduce((total, line) => total + rows(line), 0) +
      (last === `` ? 0 : rows(last))
    );
  }

  // One running package in the progress display, split over two or three
  // lines when it does not fit in `columns`.
  static progressLine({
    index,
    name,
    at,
    path,
    runScript,
    time,
    columns,
  }: {
    index: string;
    name: string;
    at: string;
    path: string;
    runScript: string;
    time: string;
    columns: number;
  }): string {
    const fits = (text: string) => stringWidth(text) <= columns;
    const fit = (text: string) => `${sliceAnsi(text, 0, columns)}\n`;
    // continuation lines start in the same column as the text after the index
    const spacer = ` `.repeat(stringWidth(index));

    const line = `${index} ${name}${at}${path} ${runScript} ${time}`;

    if (fits(line)) {
      return `${line}\n`;
    }

    const nameAtPath = `${index} ${name}${at}${path}`;
    const scriptAndTime = fit(`${spacer} ${runScript} ${time}`);

    if (fits(nameAtPath)) {
      return `${nameAtPath}\n${scriptAndTime}`;
    }

    return fit(`${index} ${path}`) + fit(`${spacer} ${name}`) + scriptAndTime;
  }
}
