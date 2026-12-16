import { Plugin } from "@yarnpkg/core";

import test from "./commands/test/index.js";

const plugin: Plugin = {
  commands: [test],
};

export default plugin;
