# OneMeet Kit Compatibility Report

- Compared on: 2026-12-25
- V3 source baseline: `ee229ff0d9509e26a29d6d4eca3fe6d1cff72eec`
- Current Kit baseline: `master`, inspected tree `8e518192b0a0469a54c61cb5a4fd964f20e4fbf4`
- Method: compare the embedded/source Kit manifests by relative path and recorded SHA-256. This is a manifest comparison, not a runtime compatibility test.

## 1. Web Kit — exact match

| Item | V3 embedded Kit | Current Kit |
|---|---:|---:|
| Version | 3.1.1 | 3.1.1 |
| Manifest file count | 677 | 677 |
| Same path and same hash | 677 | 677 |
| Changed shared files | 0 | 0 |
| Only in one manifest | 0 | 0 |

The V3 embedded `Custom Label/kit/MANIFEST.json` and current Kit `web/MANIFEST.json` describe the same 677 files with identical hashes.

**Conclusion:** the controls plan/handover statements that QR Code 3 still uses old web Kit 2.32.1 are stale or refer to an earlier working state. At the pinned V3 commit, the embedded web Kit is 3.1.1 and is manifest-identical to the current Kit baseline. Do not repeat a web Kit 3 migration or re-take it without new evidence.

## 2. Desktop Kit — version gap

| Item | V3 embedded Desktop Kit | Current Kit |
|---|---:|---:|
| Version | 0.14.0 | 0.19.0 |
| Manifest file count | 20 | 36 |
| Identical shared paths/hashes | 15 | 15 |
| Changed shared paths | 5 | 5 |
| Additional current Kit paths | 0 | 16 |
| V3-only paths | 0 | 0 |

Five shared paths have different hashes:
- `kit/AppCore.js`
- `kit/WindowState.js`
- `kit/config.js`
- `kit/payload.js`
- `native-printer.js`

Sixteen paths are present in current Kit 0.19.0 but absent from V3's embedded 0.14.0:
- `kit/app-log.js`
- `kit/backup-names.js`
- `kit/excel-com.js`
- `kit/excel-import.js`
- `kit/excel-look.js`
- `kit/excel-read.ps1`
- `kit/fuses.js`
- `kit/online.js`
- `kit/online.json`
- `kit/pack-loader.js`
- `kit/paid-gate.js`
- `kit/renewal.js`
- `kit/run-mode.js`
- `kit/setup-installer.js`
- `kit/sys-tools.js`
- `kit/updater.js`

**Conclusion:** desktop Kit 0.19.0 is not a drop-in identical replacement for V3's 0.14.0. It adds capabilities and changes core shared files. Before reuse, read each 0.15–0.19 changelog entry and the desktop README upgrade notes, then make a project-specific compatibility plan. Do not blindly overwrite V3's embedded desktop Kit.

## 3. Current Kit build/type direction

Current web Kit 3.1.1:
- has TypeScript source and JSDoc-checked JavaScript in `web/src/`;
- emits plain ESM and declarations into `web/esm/`;
- builds classic compatibility files from ESM using Rollup;
- provides a Vite entry point and tree-shaking path for projects;
- uses TypeScript 7.1.2, Vite 8.4.4, Rollup 5.0.2, Playwright 1.66.1 and axe-core Playwright 4.14.1 in its declared web dev dependencies;
- has a serial Node test suite and browser E2E tests.

The Kit's `tsconfig.json` currently sets `strict: false` for the mixed legacy source migration. OneMeet Next's own new domain/application packages may use stricter compiler options without forcing the entire Kit to be rewritten.

## 4. Reuse decision for OneMeet Next

1. Treat Web Kit 3.1.1 as the current matching baseline. Pin the exact source commit and use its released manifest rather than copying files by hand.
2. Evaluate Desktop Kit 0.19.0 separately against the V3 0.14.0 API and the OneMeet Next Electron shell. Do not assume the 16 added files are all required.
3. Preserve the Kit's one-source-of-truth rule for tokens and controls. Project-specific UI should compose Kit parts rather than fork them.
4. Do not run Kit release/take scripts against the private source repositories from OneMeet Next. Any integration must happen in this repository or through an approved package/subtree snapshot with provenance.
5. No runtime test or Windows smoke test was performed in this comparison.
