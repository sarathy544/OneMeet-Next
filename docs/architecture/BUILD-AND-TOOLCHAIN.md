# Build and Toolchain Baseline

- **Status:** accepted initial baseline; Electron/TypeScript versions and lockfile are committed.
- **Validation:** GitHub Actions completed dependency installation, strict typecheck and all 27 Node tests successfully on commit `060c53cd87dfa6e489bdc1bd32330458a411f470`. Windows runtime validation remains pending.

## 1. Runtime and package management

| Item | Baseline | Reason |
|---|---|---|
| Package manager | npm | Existing OneMeet repositories use npm and package-lock |
| Node.js | 22.12+ | Electron 44.7.0 and TypeScript 7.1.2 support this baseline |
| Desktop runtime | Electron 44.7.0 | pinned exact version |
| Renderer | browser-native HTML/CSS + ES modules | aligns with OneMeet Kit Web 3.1.1; no React rewrite |
| Domain/application | strict TypeScript checking | strict compiler options; JSDoc bootstrap modules initially |
| Test runner | Node built-in test | no test framework dependency for pure logic |
| UI E2E | Playwright | add when editor renderer interactions exist |

## 2. Pinned dependencies

The current package manifest pins:
- Electron 44.7.0;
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
- `npm run typecheck` — strict TypeScript checking of JSDoc-typed domain/application and renderer modules.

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

GitHub Actions:
1. checks out the repository;
2. sets Node 22.16.0;
3. runs `npm ci --ignore-scripts --no-audit --no-fund`;
4. runs `npm run typecheck`;
5. runs `npm test`.

Electron's install script is intentionally skipped in this first CI job because the job does not launch the Electron GUI. This keeps the domain/security checks independent from the large runtime binary download. A later Windows runtime job must install Electron normally and exercise the real shell.

## 6. Remaining validation

- CI PASS on `cebb6beaf56edd1cfdea5da1c58ca64935548d3f`: dependency install, strict typecheck and 27 tests.
- Windows headless Electron smoke PASS: custom app protocol, renderer document, preload bridge and app-version IPC.
- Still required: packaged ASAR path test, manual interactive GUI review, negative IPC integration tests and installer smoke.
- Add Vite only when the Kit ESM integration/build spike requires it.
- Add Playwright and axe-core when real editor UI components are introduced.
- Run dependency vulnerability and licence review before adding any product dependency.
