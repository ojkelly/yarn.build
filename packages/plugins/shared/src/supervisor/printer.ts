import sliceAnsi from "slice-ansi";
import stringWidth from "string-width";

const CSI = `\x1b[`;
// Synchronized output (DEC mode 2026): the terminal shows the frame once it
// is complete. Terminals without support ignore these sequences.
const SYNC_START = `${CSI}?2026h`;
const SYNC_END = `${CSI}?2026l`;
export const HIDE_CURSOR = `${CSI}?25l`;
export const SHOW_CURSOR = `${CSI}?25h`;
const ERASE_LINE_END = `${CSI}K`;
const ERASE_DOWN = `${CSI}J`;

// terminals treat a count of 0 as 1
const cursorUp = (lines: number) => (lines > 0 ? `${CSI}${lines}A` : ``);

/**
 * A block of rows redrawn in place, such as the progress display. Each call
 * returns the escape sequence for one frame, to be written in a single write.
 * The cursor rests at the start of the row below the block between frames.
 */
export class LiveRegion {
  private previous: string[] = [];
  private columns = 0;
  private cursorHidden = false;

  constructor(private readonly size: () => { columns: number; rows: number }) {}

  render(frame: string): string {
    const { columns, rows } = this.size();
    const next = this.toRows(frame, columns, rows);
    const previous = this.previous;
    const resized = previous.length > 0 && columns !== this.columns;

    if (
      !resized &&
      next.length === previous.length &&
      next.every((row, index) => row === previous[index])
    ) {
      return ``;
    }

    let output = this.cursorHidden ? `` : HIDE_CURSOR;

    output += `${cursorUp(previous.length)}\r`;

    // rows keep their old wrapping after a resize, so start again
    if (resized) {
      output += ERASE_DOWN;
    }

    next.forEach((row, index) => {
      if (resized || row !== previous[index]) {
        output += `${row}${ERASE_LINE_END}`;
      }
      output += `\r\n`;
    });

    if (!resized && next.length < previous.length) {
      output += ERASE_DOWN;
    }

    this.previous = next;
    this.columns = columns;
    this.cursorHidden = true;

    return `${SYNC_START}${output}${SYNC_END}`;
  }

  // Erase the block and show the cursor again.
  clear(): string {
    if (!this.cursorHidden) {
      return ``;
    }

    const output = `${cursorUp(this.previous.length)}\r${ERASE_DOWN}${SHOW_CURSOR}`;

    this.previous = [];
    this.cursorHidden = false;

    return `${SYNC_START}${output}${SYNC_END}`;
  }

  // One string per terminal row. Rows stop one column short of the width so
  // the terminal never wraps them, and the block stops one row short of the
  // height so the cursor can always move back to its top.
  private toRows(frame: string, columns: number, rows: number): string[] {
    const lines = frame.endsWith(`\n`)
      ? frame.slice(0, -1).split(`\n`)
      : frame.split(`\n`);
    const width = Math.max(1, columns - 1);

    return lines
      .slice(0, Math.max(1, rows - 1))
      .map((line) =>
        stringWidth(line) > width ? sliceAnsi(line, 0, width) : line,
      );
  }
}

export class Printer {
  // The progress display: the header, the worker slots and the footer, each
  // a string of newline-terminated lines. Slots are dropped from the end so
  // the header and footer fit in a frame one row short of `rows`, as
  // LiveRegion requires.
  static progressFrame({
    header,
    slots,
    footer,
    rows,
  }: {
    header: string;
    slots: string;
    footer: string;
    rows: number;
  }): string {
    const lines = (text: string) =>
      text === `` ? [] : text.replace(/\n$/, ``).split(`\n`);
    const available = Math.max(
      0,
      rows - 1 - lines(header).length - lines(footer).length,
    );
    const kept = lines(slots).slice(0, available);

    return `${header}${kept.map((line) => `${line}\n`).join(``)}${footer}`;
  }

  static planningStatus({
    command,
    checked,
    toRun,
    time,
  }: {
    command: string;
    checked: number;
    toRun: number;
    time: string;
  }): string {
    const packages = checked === 1 ? `package` : `packages`;

    return `Planning ${command}: ${checked} ${packages} checked, ${toRun} to run (${time})\n`;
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

    // Split text over as many continuation lines as it needs. Each slice
    // starts where the previous one ended in display columns, so a
    // double-width character that would straddle the edge starts the next
    // line.
    const wrap = (text: string) => {
      const width = Math.max(1, columns - spacer.length - 1);
      const total = stringWidth(text);
      let output = ``;

      for (let start = 0; start < total;) {
        let row = sliceAnsi(text, start, start + width);

        // a double-width character wider than the whole line
        if (stringWidth(row) === 0) {
          row = sliceAnsi(text, start, start + 2);
        }

        const rowWidth = stringWidth(row);

        if (rowWidth === 0) {
          break;
        }

        output += `${spacer} ${row}\n`;
        start += rowWidth;
      }

      return output;
    };

    const line = `${index} ${name}${at}${path} ${runScript} ${time}`;

    if (fits(line)) {
      return `${line}\n`;
    }

    const nameAtPath = `${index} ${name}${at}${path}`;
    const scriptAndTime = wrap(`${runScript} ${time}`);

    if (fits(nameAtPath)) {
      return `${nameAtPath}\n${scriptAndTime}`;
    }

    return fit(`${index} ${path}`) + fit(`${spacer} ${name}`) + scriptAndTime;
  }
}
