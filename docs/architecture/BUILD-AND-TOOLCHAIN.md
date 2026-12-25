# Build and Toolchain Baseline

- Status: accepted baseline; exact dependencies and lockfile are committed. Windows runtime validation remains required.
- Evidence: V3 root package metadata and OneMeet Kit Web 3.1.1 package metadata inspected on 2026-12-25.

## 1. Runtime and package management

| Item | Baseline | Evidence / reason |
|---|---|---|
| Package manager | npm | Existing OneMeet repositories use npm and package-lock |
| Node.js | Node 22 LTS line; minimum must be set after Electron/build compatibility check | V3 declares Node >=20; current environment used for this inspection is Node 22.16.0 |
| Desktop runtime | Electron 44.7.0 baseline candidate | V3 root package pins 44.7.0 |
| Renderer | browser-native HTML/CSS + ES modules + Vite | aligns with Kit 3.1.1 and avoids a React rewrite |
| Domain/application | strict TypeScript | strong contracts and framework independence |
| Legacy JS integration | JSDoc and `// @ts-check`, migrate incrementally | matches the Kit's current migration method |

## 2. Existing OneMeet dependency versions

Current Kit Web 3.1.1 declares:
- TypeScript 7.1.2;
- Vite 8.4.4;
- Rollup 5.0.2;
- Playwright 1.66.1;
- `@axe-core/playwright` 4.14.1.

V3 root declares:
- Electron 44.7.0;
- ESLint 10.17.0;
- `@electron/asar` 4.3.4;
- `@electron/fuses` 2.1.3;
- `xlsx ^0.18.5` (must undergo dependency/security review before reuse).

These are source-observed versions, not permission to add every dependency. Only add a dependency when a concrete capability requires it.

## 3. Proposed build layout

- npm workspaces for `apps/desktop` and cohesive `packages/*`;
- Vite builds the renderer and consumes the Kit's ESM entry point;
- TypeScript checks domain/application/contracts with strict options;
- Node's built-in test runner covers pure logic and contracts;
- Playwright covers real browser interaction and visual regression;
- Electron main/preload are built and packaged through a separately tested desktop pipeline;
- package-lock is committed and CI uses `npm ci`.

The exact Electron main/preload bundling method is not selected until the secure shell spike proves the output format and preload path work in packaged Windows builds.

## 4. Strict TypeScript settings for new code

Recommended compiler settings:
- `strict: true`;
- `noUncheckedIndexedAccess: true`;
- `exactOptionalPropertyTypes: true`;
- `noImplicitOverride: true`;
- `noFallthroughCasesInSwitch: true`;
- `forceConsistentCasingInFileNames: true`;
- `verbatimModuleSyntax: true`;
- `skipLibCheck: true` only where dependency declaration noise requires it.

Do not apply strict settings to the entire existing Kit in one change. Its current migration tsconfig is intentionally more permissive while JavaScript moves to TypeScript.

## 5. Remaining validation

1. Verify Electron 44.7.0 with the chosen Node development version and supported Windows target.
2. Build a minimal secure main/preload/renderer shell.
3. Import a small Kit ESM component through Vite and verify tree-shaking/build output.
4. Type-check a pure domain package under the strict settings above.
5. Run Node unit tests and one Playwright smoke test.
6. Build a Windows package and verify preload/CSP/custom app origin.
7. Confirm `npm ci` and strict typecheck in GitHub Actions.
8. Run dependency vulnerability and licence review before adopting SheetJS or any other third-party package.

## 6. Current implementation and validation status

- `package.json` pins Electron 44.7.0 and TypeScript 7.1.2.
- `package-lock.json` is committed and contains the resolved transitive dependency metadata for both tools.
- `tsconfig.json` enables `strict`, `checkJs`, `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes` for domain/application and renderer modules.
- CI runs `npm ci --ignore-scripts`, strict typecheck and Node tests. Electron's install script is skipped because the current CI job does not launch Electron.
- The latest CI run must complete before npm install, typecheck and test status can be called PASS.
- Electron runtime launch and Windows packaging remain NOT RUN.
