import { Plugin } from "@yarnpkg/core";

import build from "@yarn.build/yarn-plugin-build/src/commands/build/index.js";
import buildQuery from "@yarn.build/yarn-plugin-build/src/commands/buildQuery/index.js";
import test from "@yarn.build/yarn-plugin-test/src/commands/test/index.js";

const plugin: Plugin = {
  commands: [buildQuery, build, test],
};

export default plugin;
