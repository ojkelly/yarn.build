# Building yarn.build

Clone this repo, and install the dependencies `yarn install`

To test run `yarn build` to build everything in the `packages/examples` folder.

To update the plugin run `yarn build -c build:update` in the root directory.

## Releases

Releases are automatic:

- `.github/workflows/release.yml` publishes a GitHub release for each SemVer
  tag in the format `v*`.
- `.github/workflows/release-latest.yml` replaces the `latest` release, which
  `https://yarn.build/latest` serves, on every push to `main`.

```bash
git tag -a "vX.X.X" -m "Release notes"
git push --tags
```
