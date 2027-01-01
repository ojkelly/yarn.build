"use strict";

// Writes the monorepo the website demo builds: TypeScript packages in eight
// layers, each package depending on packages in the layer before it. The
// layers vary in width, so a 16-CPU machine is sometimes saturated and
// sometimes waiting on dependencies.
// The first layer is 40 tiny packages whose build only copies files; every
// other package runs `tsc`. Each build then sleeps for the time pauseFor
// gives it, in scripts/build.js.

const fs = require("fs");
const path = require("path");

const SCOPE = "@acme";
const MIN_MODULES = 6;
const MAX_MODULES = 54;
const MAX_PAUSE = 0.8;
const FUNCTIONS = 12;

const DOMAINS = [
  "users",
  "billing",
  "inventory",
  "orders",
  "notifications",
  "analytics",
  "catalog",
  "cart",
  "checkout",
  "shipping",
  "reviews",
  "recommendations",
  "support",
  "reporting",
  "audit",
  "accounts",
];

// 40 tiny packages that build in under a second
const TINY = [
  "constants",
  "assert",
  "clamp",
  "sleep",
  "uuid",
  "slugify",
  "deep-equal",
  "deep-merge",
  "debounce",
  "throttle",
  "memoize",
  "once",
  "pick",
  "omit",
  "chunk",
  "range",
  "invariant",
  "noop",
  "identity",
  "is-defined",
  "to-array",
  "escape-html",
  "hash",
  "ms",
  "trim",
  "pad",
  "capitalize",
  "camel-case",
  "kebab-case",
  "flatten",
  "unique",
  "group-by",
  "sort-by",
  "sum",
  "mean",
  "zip",
  "partition",
  "base64",
  "bytes",
  "percent",
];

// Layers of 40 tiny packages, then 7, 20, 6, 10, 38, 12 and 5: wide layers
// keep every worker busy, narrow ones leave workers idle while they wait.
const LAYERS = [
  TINY,
  ["types", "config", "logger", "errors", "utils", "env", "ids"],
  [
    "dates",
    "money",
    "crypto",
    "metrics",
    "tracing",
    "i18n",
    "flags",
    "retry",
    "queue",
    "db",
    "cache",
    "http",
    "auth",
    "events",
    "validation",
    "storage",
    "email",
    "sms",
    "pdf",
    "search",
  ],
  ["payments", "geo", "images", "schema", "rate-limit", "jobs"],
  DOMAINS.slice(0, 10).map((d) => `${d}-model`),
  [
    ...DOMAINS.map((d) => `${d}-service`),
    ...DOMAINS.map((d) => `${d}-events`),
    "search-index",
    "exports",
    "imports",
    "webhooks",
    "sync",
    "ledger",
  ],
  DOMAINS.slice(0, 12).map((d) => `${d}-api`),
  ["graphql", "rest", "grpc", "web", "admin"],
];

// Each package depends on three packages of the layer before it, chosen by
// position so the graph is the same on every run.
const OFFSETS = [0, 5, 11];

// [name, dependencies]; a package depends only on packages listed above it
const PACKAGES = LAYERS.flatMap((layer, depth) =>
  layer.map((name, i) => {
    const previous = LAYERS[depth - 1] ?? [];
    const dependencies =
      previous.length === 0
        ? []
        : [...new Set(OFFSETS.map((o) => previous[(i + o) % previous.length]))];

    return [name, dependencies];
  }),
);

// FNV-1a hash of a package name, so its size and pause are the same on every
// run.
const hashName = (name) => {
  let hash = 0x811c9dc5;

  for (const char of name) {
    hash = Math.imul(hash ^ char.charCodeAt(0), 0x01000193);
  }

  return hash >>> 0;
};

// Number of TypeScript modules in a package, MIN_MODULES to MAX_MODULES.
const modulesFor = (name) =>
  MIN_MODULES + (hashName(name) % (MAX_MODULES - MIN_MODULES + 1));

// Seconds a package's build sleeps in scripts/build.js. With 16 builds at
// once, `tsc` start-up takes most of each build and hides the difference in
// module counts; the sleep stands in for build work of different sizes, so
// packages finish at visibly different times. Tiny packages sleep 0.1 to
// 0.9s in steps of 0.04s; the rest sleep 0 to MAX_PAUSE in tenths, after
// `tsc`.
const pauseFor = (name) => {
  const step = hashName(name) >>> 8;

  return TINY.includes(name)
    ? Math.round((0.1 + (step % 21) * 0.04) * 100) / 100
    : (step % (MAX_PAUSE * 10 + 1)) / 10;
};

// The build step every package calls: it sleeps for the seconds it is given,
// then, in a package without a tsconfig.json, copies src to dist.
const BUILD_SCRIPT = `"use strict";

const fs = require("fs");

const seconds = Number(process.argv[2] ?? 0);

setTimeout(() => {
  if (!fs.existsSync("tsconfig.json")) {
    fs.cpSync("src", "dist", { recursive: true });
  }
}, seconds * 1000);
`;

const moduleSource = (index) => {
  const lines = [
    `export interface Item${index} {`,
    `  id: string;`,
    `  value: number;`,
    `  tags: ReadonlyArray<string>;`,
    `}`,
    ``,
  ];

  for (let f = 0; f < FUNCTIONS; f++) {
    lines.push(
      `export function group${index}_${f}<T extends Item${index}>(items: ReadonlyArray<T>): Map<string, T[]> {`,
      `  const groups = new Map<string, T[]>();`,
      `  for (const item of items) {`,
      `    const key = item.tags[${f % 3}] ?? "none";`,
      `    groups.set(key, [...(groups.get(key) ?? []), { ...item, value: item.value + ${f} }]);`,
      `  }`,
      `  return groups;`,
      `}`,
      ``,
    );
  }

  return lines.join("\n");
};

const indexSource = (name, dependencies, modules) => {
  const imports = dependencies.map(
    (dep, i) => `import { describe as dep${i} } from "${SCOPE}/${dep}";`,
  );
  const exports = Array.from(
    { length: modules },
    (_, i) => `export * from "./module${i}";`,
  );
  const parts = [`"${name}"`, ...dependencies.map((_, i) => `dep${i}()`)];

  return [
    ...imports,
    ...exports,
    ``,
    `export const describe = (): string => [${parts.join(", ")}].join(" < ");`,
    ``,
  ].join("\n");
};

const writeJson = (file, value) =>
  fs.writeFileSync(file, JSON.stringify(value, null, 2) + "\n");

// Writes the monorepo into `root`, which must be empty. `pluginPath` is the
// absolute path of the yarn.build plugin bundle to install.
const writeDemoMonorepo = ({
  root,
  pluginPath,
  packageManager,
  typescript,
}) => {
  writeJson(path.join(root, "package.json"), {
    name: "acme",
    private: true,
    workspaces: ["packages/*"],
    packageManager,
  });
  fs.writeFileSync(path.join(root, "yarn.lock"), "");
  fs.mkdirSync(path.join(root, "scripts"));
  fs.writeFileSync(path.join(root, "scripts", "build.js"), BUILD_SCRIPT);
  fs.writeFileSync(
    path.join(root, ".yarnrc.yml"),
    [
      "nodeLinker: node-modules",
      "plugins:",
      `  - path: ${JSON.stringify(pluginPath)}`,
      "",
    ].join("\n"),
  );

  for (const [name, dependencies] of PACKAGES) {
    const dir = path.join(root, "packages", name);
    const src = path.join(dir, "src");
    const tiny = TINY.includes(name);
    const pause = pauseFor(name);

    // a tiny package ships its JavaScript and types already written, and the
    // build script copies them to dist
    const step = `node ../../scripts/build.js ${pause}`;
    const build = tiny ? step : `tsc -p . && ${step}`;

    fs.mkdirSync(src, { recursive: true });
    writeJson(path.join(dir, "package.json"), {
      name: `${SCOPE}/${name}`,
      version: "1.0.0",
      private: true,
      main: "dist/index.js",
      types: "dist/index.d.ts",
      scripts: { build },
      dependencies: Object.fromEntries(
        dependencies.map((dep) => [`${SCOPE}/${dep}`, "workspace:^"]),
      ),
      ...(tiny ? {} : { devDependencies: { typescript } }),
    });

    if (tiny) {
      fs.writeFileSync(
        path.join(src, "index.js"),
        `exports.describe = () => ${JSON.stringify(name)};\n`,
      );
      fs.writeFileSync(
        path.join(src, "index.d.ts"),
        "export declare const describe: () => string;\n",
      );
      continue;
    }

    writeJson(path.join(dir, "tsconfig.json"), {
      compilerOptions: {
        target: "ES2022",
        module: "commonjs",
        moduleResolution: "node",
        declaration: true,
        strict: true,
        skipLibCheck: true,
        rootDir: "src",
        outDir: "dist",
      },
      include: ["src"],
    });

    const modules = modulesFor(name);

    for (let i = 0; i < modules; i++) {
      fs.writeFileSync(path.join(src, `module${i}.ts`), moduleSource(i));
    }
    fs.writeFileSync(
      path.join(src, "index.ts"),
      indexSource(name, dependencies, modules),
    );
  }
};

module.exports = { PACKAGES, SCOPE, modulesFor, pauseFor, writeDemoMonorepo };
