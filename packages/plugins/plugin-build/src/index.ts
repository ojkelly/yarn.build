import { Plugin } from "@yarnpkg/core";

import build from "./commands/build/index.js";
import buildQuery from "./commands/buildQuery/index.js";

const plugin: Plugin = {
  commands: [build, buildQuery],
};

export default plugin;
