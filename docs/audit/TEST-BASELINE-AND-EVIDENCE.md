# V3 — Test Baseline and Evidence Policy

- Source baseline: `ee229ff0d9509e26a29d6d4eca3fe6d1cff72eec`
- Status: test infrastructure inspected; V3 tests were not executed as part of the source audit.

## 1. Test infrastructure observed

V3's root `package.json` provides:
- `npm test` — `node tools/run-tests.cjs`;
- `npm run test:list` — list what would run, without executing;
- `npm run test:grid` — focused grid tests;
- `npm run test:browser`, `test:develop`, `test:desktop`, `test:keymaker`;
- `npm run test:excel-import`, `test:barcode-engine`, `test:kit`;
- `npm run lint` — ESLint.

The runner discovers JavaScript-family files under `tests/` and launches each in its own process. It distinguishes PASS, FAIL and BLOCKED, and supports focused selection and JSON reporting.

## 2. Tests requiring private signing material

The runner identifies four tests that require the licence private key:
- `app.test.mjs`;
- `desktop.test.mjs`;
- `develop.test.mjs`;
- `keymaker.test.mjs`.

The key is intentionally not stored in the repository. Without it, these tests are BLOCKED, not failed. Private signing keys must never enter Git, CI logs, fixtures, public artefacts or AI context.

## 3. OneMeet Next foundation CI evidence

GitHub Actions run `51769579199` on commit `8d537428b6c4a1eb52fa87fb3556c7648f51fc75` completed successfully:
- Linux: `npm ci --ignore-scripts`, `npm run typecheck`, `npm test`;
- Windows: `npm ci` with Electron runtime, then Electron renderer/preload/IPC and IndexedDB persistence smoke;
- `npm audit --audit-level=high` reported 0 vulnerabilities;
- 44 Node tests passed;
- strict TypeScript/JSDoc typecheck passed;
- Electron 44.13.3 UI created a label design, listed it from IndexedDB, reloaded the renderer and confirmed persistence.

This validates the initial OneMeet Next foundation and first design vertical slice only. It does not validate the V3 source test suite, production packaging, physical printer output or barcode/QR scan reliability.

## 4. Audit execution record

For the V3 source audit:
- repository tree and selected source files were inspected remotely;
- V3 tests were not executed;
- no V3 dependencies were installed;
- no V3 lint, build, security scan, Windows packaging or printer/scanner test was run.

These V3 checks remain NOT RUN.
