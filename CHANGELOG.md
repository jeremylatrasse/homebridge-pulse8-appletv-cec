# Changelog

All notable changes to `homebridge-pulse8-appletv-cec` are documented in this file.

## [0.0.14] - 2026-12-19

- **Consecutive Missed-Scan Tolerance:** `Pulse8AppleTvCecPlatform.reconcileDiscoveredAppleTvs()` now waits for **3 consecutive missed CEC scans** before unregistering a cached Apple TV accessory (resetting the counter if the Apple TV is seen again), preserving HomeKit rooms and automations if a scan temporarily misses a device.
- **Opt-In Cross-Plugin Target Discovery:** Added `enableExternalPluginDiscovery` (boolean, default `false`) so the plugin no longer reads other Homebridge plugins' `config.json` entries or `homebridge-*-discovery.json` files unless explicitly enabled by the user.

## [0.0.13] - 2026-12-13

- **Homebridge Verified Readiness:** Added an early `config` null/object guard in `Pulse8AppleTvCecPlatform`, hardened `cec-client` `spawn`/`stdin` and HTTP `url` error handling, added top-level `required: ["name"]` and cleaned up `config.schema.json`, updated `README.md`/`LICENSE`/`MAINTAINING.md`, and expanded CI testing to Node `22`, `24`, and `26`.

## [0.0.12] - 2026-12-11

- Ignored empty `devices` filter entries and restricted matching only when `deviceSelectionMode` is set to `selected`.

## [0.0.11] - 2026-12-11

- Bumped package version to `0.0.11` for release.

## [0.0.10] - 2026-12-11

- Renamed release workflow to `.github/workflows/bump-version.yml`.

## [0.0.9] - 2026-12-11

- Bumped package version for release synchronization.

## [0.0.8] - 2026-12-11

- Upgraded `actions/checkout` and `actions/setup-node` to `v7` in `.github/workflows/bump-version.yml` for Node 24 runner compatibility.

## [0.0.7] - 2026-12-11

- Added Pulse-Eight Apple TV auto-detection and `deviceSelectionMode` HomeKit exposure selector in Homebridge UI.

## [0.0.6] - 2026-12-11

- Removed legacy `trinnov*` config aliases in favor of generic `target*` configuration keys.

## [0.0.5] - 2026-12-08

- Enabled automated `npm ci`, `npm test`, and npm OIDC Trusted Publishing in `.github/workflows/bump-version.yml` alongside GitHub Release creation.

## [0.0.4] - 2026-12-08

- Added `CHANGELOG.md` and automated GitHub Release notes creation/updates in `.github/workflows/bump-version.yml` so Homebridge UI displays release notes for every version.

## [0.0.3] - 2026-12-08

- **Node.js 26.14 & Homebridge 2.5.1 Support:** Updated `engines` (`node: ^22.12.0 || ^24.0.0 || ^26.0.0`, `homebridge: ^1.8.0 || ^2.0.0`), added `"supports-hap"` keyword, and upgraded devDependencies (`@types/node@^26.6.11`, `homebridge@^2.5.1`, `typescript@^6.0.3`) with `ES2024` / `NodeNext`.
- Converted `'homebridge'` imports to `import type` so zero runtime `require('homebridge')` calls are emitted against ESM-only Homebridge 2.x.
- Added Homebridge 2.5+ `api.isHapEnabled()` and `api.isHapExternalsOnly()` guards for bridged accessory registration and compatibility tests in `test-cec.mjs`.

## [0.0.2] - 2026-11-18

- Rearchitected for broader manufacturer network target interfaces, built-in AVR presets, and enhanced HomeKit options.

## [0.0.1] - 2026-11-18

- Initial npm-ready release with Pulse-Eight HDMI-CEC bridge and target volume/power dispatch.
