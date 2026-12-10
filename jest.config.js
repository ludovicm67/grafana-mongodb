// force timezone to UTC to allow tests to work regardless of local timezone
// generally used by snapshots, but can affect specific tests
process.env.TZ = 'UTC';

const { grafanaESModules, nodeModulesToTransform } = require('./.config/jest/utils');

// The @grafana/* 13.2 packages depend on @react-hookz/web and @ver0/deep-equal, which
// only ship an ES module build. They are already part of the list in the create-plugin
// repository, but not in the scaffolding released so far. See "ESM errors with Jest"
// in .config/README.md.
const extraESModules = ['@react-hookz/web', '@ver0/deep-equal'];

// Jest configuration provided by Grafana scaffolding
const scaffoldConfig = require('./.config/jest.config');

// The d3 packages used by @grafana/data now only ship `.mjs` files (d3-interpolate 3.0.2
// and later), which the scaffolded transform pattern does not match. This mirrors the
// `021-jest-transform-mjs` migration of create-plugin and can go once the scaffolding is
// updated with it.
const swcTransform = scaffoldConfig.transform['^.+\\.(t|j)sx?$'];

module.exports = {
  ...scaffoldConfig,
  transform: { '^.+\\.(t|j|mj)sx?$': swcTransform },
  transformIgnorePatterns: [nodeModulesToTransform([...grafanaESModules, ...extraESModules])],
};
