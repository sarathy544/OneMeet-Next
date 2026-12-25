# V3 — Test Baseline and Evidence Policy

- Source baseline: `ee229ff0d9509e26a29d6d4eca3fe6d1cff72eec`
- Status: test infrastructure inspected; no tests executed in this audit.

## 1. Test infrastructure observed

V3's root `package.json` provides:
- `npm test` — `node tools/run-tests.cjs`;
- `npm run test:list` — list what would run, without executing;
- `npm run test:grid` — focused grid tests;
- `npm run test:browser`, `test:develop`, `test:desktop`, `test:keymaker`;
- `npm run test:excel-import`, `test:barcode-engine`, `test:kit`;
- `npm run lint` — ESLint.

The test runner discovers JavaScript-family files under `tests/` and launches each in its own process. It distinguishes:
- PASS — exit code 0;
- FAIL — non-zero failure;
- BLOCKED — required environment/material unavailable, reported separately rather than hidden.

It supports focused selection with `--only`, inventory-only `--list`, JSON reporting and `--strict` where BLOCKED is an unacceptable CI result.

## 2. Tests requiring private signing material

The runner explicitly identifies four tests that require the licence private key:
- `app.test.mjs`;
- `desktop.test.mjs`;
- `develop.test.mjs`;
- `keymaker.test.mjs`.

The key is intentionally not stored in the repository. Without it, these tests are BLOCKED, not failed. OneMeet Next must preserve this separation: private signing keys never enter Git, CI logs, fixtures, public artefacts or AI context.

Do not create a dummy production key or weaken these tests to make CI green. Use a safe test-only signing key generated in an isolated test environment if the test design permits it, and keep production-key operations outside CI.

## 3. Test areas visible in the source tree

The source has tests and fixtures for:
- label output and golden render comparisons;
- barcode/QR engine, sizing, decode and dot geometry;
- job/run/proof/print-set and print lifecycle;
- data grid, table, Excel import and mapping;
- IndexedDB store, backup/restore and file formats;
- Electron IPC, CSP, preload and desktop Kit boundaries;
- UI standards, theme, accessibility, keyboard and browser interactions;
- licensing/trial and signing;
- performance/benchmarks and application packaging.

A source test file existing is not evidence that it passes. A test command must be run and its output recorded.

## 4. OneMeet Next test policy

- Start with focused domain and adapter tests.
- Keep private-key tests separate and explicitly BLOCKED where credentials are unavailable.
- Use synthetic project data only.
- Use golden output fixtures for deterministic geometry/rendering.
- Use independent decoders for software QR/barcode verification.
- Use Playwright for real user interactions and visual regression.
- Run physical printer/scanner acceptance separately; it cannot be inferred from software tests.
- Run the full suite only at the agreed promotion/release gate or when the owner explicitly authorises it.
- Record exact commands, runtime versions, test counts and PASS/FAIL/BLOCKED/NOT RUN status.

## 5. OneMeet Next foundation CI evidence\n\nGitHub Actions run `51766970171` on commit `cebb6beaf56edd1cfdea5da1c58ca64935548d3f` completed successfully. The Linux job ran `npm ci --ignore-scripts`, `npm run typecheck`, and `npm test`; all 27 tests passed. The Windows job ran `npm ci` with the Electron binary and launched the Electron runtime headlessly; it verified the renderer, custom app protocol, preload bridge and `app:get-version` IPC. This is evidence for the OneMeet Next foundation only, not the V3 source suite or physical printer behaviour.\n\n## 6. Audit execution record

For this OneMeet Next source audit:
- repository tree and selected source files were inspected remotely;
- V3 tests were not executed;
- no dependencies were installed;
- no lint, build, security scan, Electron runtime, Windows packaging or printer/scanner test was run.

All such checks remain NOT RUN.
