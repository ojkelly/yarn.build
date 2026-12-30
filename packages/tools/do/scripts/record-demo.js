#!/usr/bin/env node
/* eslint-disable no-console */

"use strict";

// Records the demo on the website, docs/build.cast: a real `yarn build` of
// an example package, run under a pseudo-terminal so the progress display
// is drawn as it is for a person at a terminal. Run with `yarn demo:record`.

const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

const WIDTH = 99;
const HEIGHT = 12;
const PROMPT = "$ ";
const COMMAND = "yarn build -r --max-concurrency 3";

// seconds: before typing starts, between keys, after the command finishes
const TYPING_DELAY = 0.5;
const KEY_DELAY = 0.06;
const END_DELAY = 2;

// Asciicast v2: a JSON header line, then one [seconds, "o", text] line per
// chunk of output. The command is typed after a prompt, then its output
// plays back at the times it was written.
const toAsciicast = ({ width, height, prompt, command, chunks }) => {
  const events = [[TYPING_DELAY, prompt]];
  let time = TYPING_DELAY;

  for (const key of command) {
    time += KEY_DELAY;
    events.push([time, key]);
  }

  time += KEY_DELAY;
  events.push([time, "\r\n"]);

  const outputStart = time;

  for (const chunk of chunks) {
    time = outputStart + chunk.time;
    events.push([time, chunk.text]);
  }

  events.push([time + END_DELAY, prompt]);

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

    child.stdout.setEncoding("utf8");
    child.stdout.on("data", (text) => {
      chunks.push({
        time: Number(process.hrtime.bigint() - start) / 1e9,
        text,
      });
    });
    child.on("error", reject);
    child.on("close", (code) => {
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
  const chunks = await record({
    cwd: path.join(root, "packages/examples/lorem-ipsum"),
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

module.exports = { toAsciicast };
