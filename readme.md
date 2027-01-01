# yarn.build

[![Netlify Status](https://api.netlify.com/api/v1/badges/6b14fc77-846f-4035-944a-ff1c7843b70d/deploy-status)](https://app.netlify.com/sites/loving-wing-5cc62e/deploys)

yarn.BUILD is a plugin for [Yarn 4 (berry)](https://github.com/yarnpkg/berry). It uses your dependency graph to build just what's needed, when it's needed. You can set up a monorepo with a few backend packages, a server package, maybe a GraphQL schema package, and a frontend package. And build it all, in the order it's needed. Then, only rebuild when something changes.

It runs the scripts already in your `package.json` files. There is no build config to write.

## Install

```bash
yarn plugin import https://yarn.build/latest/build
```

`yarn test` is a separate plugin. Skip it if your test runner already runs every workspace's tests with its own concurrency, as Vitest does with projects:

```bash
yarn plugin import https://yarn.build/latest/test
```

## Use

```bash
yarn build                  # build this package and its dependencies, in order
yarn build -c build:docker  # run another script in dependency order
yarn build --since-branch main
yarn build query            # print this package's dependency graph
yarn test                   # test this package
```

## Documentation

Full documentation is at [yarn.build](https://yarn.build):

- [How it works and the cache](https://yarn.build/#how)
- [`build` options](https://yarn.build/#build) and [`test`](https://yarn.build/#test)
- [Configuration](https://yarn.build/#config): `package.json` and `.yarnbuildrc.yml`
- [CI](https://yarn.build/#ci): building only what changed, pipeline stages
- [OpenTelemetry](https://yarn.build/#otel)
- [Troubleshooting](https://yarn.build/#troubleshooting), including upgrading from the `@ojkelly` plugin

---

For developing on this repository see [packages/plugins/readme.md](packages/plugins/readme.md)
