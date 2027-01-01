#!/usr/bin/env node
/* eslint-disable no-console */

"use strict";

// Records the demo on the website, docs/build.cast: a real `yarn build` of
// every package in a demo monorepo, written to a new temporary directory and
// installed there, run under a pseudo-terminal so the progress display is
// drawn as it is for a person at a terminal. Run with `yarn demo:record`.

const { spawn, spawnSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { writeDemoMonorepo } = require("./demo-monorepo.js");

const WIDTH = 100;
const HEIGHT = 22;
const PROMPT = "$ ";
const COMMAND = "yarn build";

// seconds: before typing starts, between keys, the longest pause in the
// output, before the next prompt, and how long the last frame stays before
// the player loops
const TYPING_DELAY = 0.5;
const KEY_DELAY = 0.06;
const IDLE_LIMIT = 1;
const END_DELAY = 1;
const HOLD = 5;

// Asciicast v2: a JSON header line, then one [seconds, "o", text] line per
// chunk of output. The command is typed after a prompt, then its output
// plays back at the times it was written, with each pause cut to IDLE_LIMIT.
// An empty event HOLD seconds after the next prompt keeps the last frame on
// screen; the player's own idle-time-limit would cut that pause too.
const toAsciicast = ({ width, height, prompt, command, chunks }) => {
  const events = [[TYPING_DELAY, prompt]];
  let time = TYPING_DELAY;

  for (const key of command) {
    time += KEY_DELAY;
    events.push([time, key]);
  }

  time += KEY_DELAY;
  events.push([time, "\r\n"]);

  let previous = 0;

  for (const chunk of chunks) {
    time += Math.min(chunk.time - previous, IDLE_LIMIT);
    previous = chunk.time;
    events.push([time, chunk.text]);
  }

  time += END_DELAY;
  events.push([time, prompt]);
  events.push([time + HOLD, ""]);

  const header = {
    version: 2,
    width,
    height,
    env: { SHELL: "/bin/sh", TERM: "xterm-256color" },
  };

  return [
    JSON.stringify(header),
    ...events.map(([seconds, text]) =>
      JSON.stringify([Number(seconds.toFixed(6)), "o", text]),
    ),
  ].join("\n");
};

// BSD `script` echoes "^D" and two backspaces when its stdin, /dev/null here,
// reaches end of file.
const stripEofEcho = (text) => text.replaceAll("^D\b\b", "");

// Yarn writes package names and other highlights in 24-bit colour, which the
// player draws as inline styles the page cannot restyle. Each colour Yarn uses
// becomes the nearest of the 16 basic colours, which the page's stylesheet
// sets to match its own palette in both themes.
const BASIC_COLORS = {
  "0;175;175": "36",
  "135;175;255": "34",
  "215;95;215": "35",
  "215;135;95": "33",
  "215;95;0": "33",
};

const toBasicColors = (text) =>
  Object.entries(BASIC_COLORS).reduce(
    (result, [rgb, code]) =>
      result.replaceAll(`\u001b[38;2;${rgb}m`, `\u001b[${code}m`),
    text,
  );

// Splits off an escape sequence cut short at the end of a chunk, so it can be
// joined to the next chunk and read whole. A sequence ends with a letter.
const splitTrailingEscape = (text) => {
  const at = text.lastIndexOf("\u001b");

  if (at === -1 || /[A-Za-z]/.test(text.slice(at + 2))) {
    return [text, ""];
  }

  return [text.slice(0, at), text.slice(at)];
};

// util-linux and BSD `script` take their arguments in different orders
const ptyCommand = (shellCommand) =>
  process.platform === "darwin"
    ? ["script", ["-q", "/dev/null", "sh", "-c", shellCommand]]
    : ["script", ["-q", "-e", "-c", shellCommand, "/dev/null"]];

const record = ({ cwd, command, width, height }) =>
  new Promise((resolve, reject) => {
    const env = { ...process.env, TERM: "xterm-256color" };

    // the progress display is drawn only when not in CI or an agent
    delete env.CI;
    delete env.CLAUDE_CODE;

    const [file, args] = ptyCommand(
      `stty cols ${width} rows ${height}; exec ${command}`,
    );
    const child = spawn(file, args, {
      cwd,
      env,
      stdio: ["ignore", "pipe", "inherit"],
    });
    const start = process.hrtime.bigint();
    const chunks = [];
    let carried = "";

    child.stdout.setEncoding("utf8");
    child.stdout.on("data", (data) => {
      const [whole, rest] = splitTrailingEscape(carried + stripEofEcho(data));
      const text = toBasicColors(whole);

      carried = rest;

      if (text.length > 0) {
        chunks.push({
          time: Number(process.hrtime.bigint() - start) / 1e9,
          text,
        });
      }
    });
    child.on("error", reject);
    child.on("close", (code) => {
      if (carried && chunks.length > 0) {
        chunks[chunks.length - 1].text += carried;
      }
      if (code === 0) {
        resolve(chunks);
      } else {
        reject(new Error(`${command} exited with ${code}`));
      }
    });
  });

const main = async () => {
  const root = path.resolve(__dirname, "../../../..");
  const output = path.join(root, "docs/build.cast");
  const manifest = JSON.parse(
    fs.readFileSync(path.join(root, "package.json"), "utf8"),
  );
  const demo = path.join(
    fs.mkdtempSync(path.join(os.tmpdir(), "yarn-build-demo-")),
    "acme",
  );

  fs.mkdirSync(demo);
  writeDemoMonorepo({
    root: demo,
    pluginPath: path.join(
      root,
      ".yarn/plugins/@yarn.build/yarn-plugin-all.cjs",
    ),
    packageManager: manifest.packageManager,
    typescript: manifest.dependencies.typescript,
  });
  console.log(`Installing the demo monorepo in ${demo}`);

  const install = spawnSync("yarn", ["install"], {
    cwd: demo,
    env: { ...process.env, YARN_ENABLE_IMMUTABLE_INSTALLS: "false" },
    stdio: "inherit",
  });

  if (install.error) throw install.error;
  if (install.status !== 0) {
    throw new Error(`yarn install exited with ${install.status}`);
  }

  const chunks = await record({
    cwd: demo,
    command: COMMAND,
    width: WIDTH,
    height: HEIGHT,
  });

  fs.writeFileSync(
    output,
    toAsciicast({
      width: WIDTH,
      height: HEIGHT,
      prompt: PROMPT,
      command: COMMAND,
      chunks,
    }) + "\n",
  );
  console.log(`Wrote ${output}`);
};

if (require.main === module) {
  main().catch((err) => {
    console.error(err);
    process.exitCode = 1;
  });
}

module.exports = {
  toAsciicast,
  stripEofEcho,
  toBasicColors,
  splitTrailingEscape,
};
