---
'@ludovicm67/mongodb-datasource': patch
---

Update every dependency to its latest release.

- Update the `@grafana/*` packages to 13.4, `grafana-plugin-sdk-go` to 0.303.3, `mongo-driver` to 2.11
  and every other npm and Go dependency, including the indirect ones.
- Type check with TypeScript 7, installed side by side with TypeScript 6 for the tools that still
  need its API, such as `@typescript-eslint`.
- Move `glob` and `minimatch` to their patched releases, which clears the `npm audit` warnings of
  the build tools.
- Update the build configuration to `@grafana/create-plugin` 10.2.2. The development stack now runs
  the Grafana OSS image, since the enterprise nightly images are no longer updated.
- Build and test on Node.js 26 and Go 1.27.5, and run the development stack on Grafana 13.4.
