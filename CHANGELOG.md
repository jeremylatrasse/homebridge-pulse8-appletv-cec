# Changelog

All notable changes to `homebridge-pulse8-appletv-cec` are documented in this file.

## [0.0.5] - 2026-12-08

- Enabled automated `npm ci`, `npm test`, and npm OIDC Trusted Publishing in `.github/workflows/version-bump.yml` alongside GitHub Release creation.

## [0.0.4] - 2026-12-08

- Added `CHANGELOG.md` and automated GitHub Release notes creation/updates in `.github/workflows/version-bump.yml` so Homebridge UI displays release notes for every version.

## [0.0.3] - 2026-12-08

- **Node.js 26.14 & Homebridge 2.5.1 Support:** Updated `engines` (`node: ^22.12.0 || ^24.0.0 || ^26.0.0`, `homebridge: ^1.8.0 || ^2.0.0`), added `"supports-hap"` keyword, and upgraded devDependencies (`@types/node@^26.6.11`, `homebridge@^2.5.1`, `typescript@^6.0.3`) with `ES2024` / `NodeNext`.
- Converted `'homebridge'` imports to `import type` so zero runtime `require('homebridge')` calls are emitted against ESM-only Homebridge 2.x.
- Added Homebridge 2.5+ `api.isHapEnabled()` and `api.isHapExternalsOnly()` guards for bridged accessory registration and compatibility tests in `test-cec.mjs`.

## [0.0.2] - 2026-11-18

- Rearchitected for broader manufacturer network target interfaces, built-in AVR presets, and enhanced HomeKit options.

## [0.0.1] - 2026-11-18

- Initial npm-ready release with Pulse-Eight HDMI-CEC bridge and target volume/power dispatch.
