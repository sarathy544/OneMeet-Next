# Build and Toolchain Baseline

- **Status:** accepted initial baseline; Electron/TypeScript versions and lockfile are committed.
- **Validation:** Linux CI and Windows Electron/IndexedDB smoke passed on commit `8d537428b6c4a1eb52fa87fb3556c7648f51fc75` (44 tests, strict typecheck, 0 high vulnerabilities, create/list/reload persistence).

## 1. Runtime and package management

| Item | Baseline | Reason |
|---|---|---|
| Package manager | npm | Existing OneMeet repositories use npm and package-lock |
| Node.js | 22.12+ | Electron 44.13.3 requirement |
| Desktop runtime | Electron 44.13.3 | pinned exact version |
| Renderer | browser-native HTML/CSS + ES modules | aligns with OneMeet Kit Web 3.1.1; no React rewrite |
| Domain/application | strict TypeScript checking | strict compiler options; JSDoc bootstrap modules initially |
| Test runner | Node built-in test | no test framework dependency for pure logic |
| UI E2E | Playwright | add when editor renderer interactions exist |

## 2. Pinned dependencies

The current package manifest pins:
- Electron 44.13.3;
- TypeScript 7.1.2.

The committed npm lockfile contains Electron's transitive dependencies and all TypeScript 7.1.2 platform-specific optional packages. CI uses `npm ci`; it does not resolve floating dependency ranges.

Other versions observed in OneMeet Kit Web 3.1.1 (Vite 8.4.4, Rollup 5.0.2, Playwright 1.66.1 and axe-core Playwright 4.14.1) are not yet dependencies of OneMeet Next. Add them only when the build/editor spike requires them.

V3 root also declares `xlsx ^0.18.5`; it is not included in OneMeet Next and requires a separate security/licence review before any future adoption.

## 3. Current scripts

- `npm start` — launch Electron desktop shell.
- `npm test` — discover and run all Node test files under `tests/`.
- `npm run test:domain` — focused domain tests.
- `npm run test:security` — focused asset-path and Electron shell security tests.
- `npm run test:docs` — required-file and local Markdown-link checks.
- `npm run typecheck` — strict TypeScript checking of JSDoc-typed domain/application, persistence and renderer modules.
- `npm run smoke:electron` — headless Electron renderer/preload/IPC smoke.

## 4. TypeScript configuration

`tsconfig.json` enables:
- `strict: true`;
- `allowJs: true` and `checkJs: true` for the bootstrap slice;
- `noUncheckedIndexedAccess: true`;
- `exactOptionalPropertyTypes: true`;
- `noImplicitOverride: true`;
- `noFallthroughCasesInSwitch: true`;
- `forceConsistentCasingInFileNames: true`;
- `noEmit: true`.

The first modules are directly executable `.mjs` files with JSDoc contracts. New substantial domain/application modules should use `.ts`; do not expand the temporary JavaScript bootstrap into a permanent untyped layer.

## 5. CI behaviour

The workflow has two jobs:
1. Linux: `npm ci --ignore-scripts`, strict typecheck and all Node tests.
2. Windows: `npm ci` with the Electron runtime binary, then launch Electron headlessly and verify the renderer, custom app protocol, preload bridge and app-version IPC.

The Linux job skips Electron's install script because it does not launch the GUI. The Windows job installs Electron normally and exercises the actual runtime.

## 6. Remaining validation

- CI PASS: dependency install, npm audit (0 vulnerabilities), strict typecheck and 44 tests on the referenced commit.
- Windows Electron smoke PASS, including actual IndexedDB create/list and renderer reload persistence.
- Still required: packaged ASAR path test, manual interactive GUI review, negative IPC integration tests and installer smoke.
- Add Vite only when the Kit ESM integration/build spike requires it.
- Add Playwright and axe-core when real editor UI components are introduced.
- Run dependency vulnerability and licence review before adding any product dependency.
