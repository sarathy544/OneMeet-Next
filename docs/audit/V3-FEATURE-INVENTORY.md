# OneMeet QR Code V3 — Initial Feature Inventory

- Source baseline: `sarathy544/OneMeet_QR_Code`
- Commit: `ee229ff0d9509e26a29d6d4eca3fe6d1cff72eec`
- Status: initial inventory from repository structure and selected product standards; individual feature behaviour still requires source-level verification.
- No source files were changed.

## 1. Product areas

| ID | Capability area | Evidence found | Migration disposition (initial) |
|---|---|---|---|
| F-001 | Custom Label Lists / data tables | app modules, list/job standards, table tests | Rebuild/Port after domain mapping |
| F-002 | Label designer | designer modules, editor standards, golden label outputs | Rebuild UI with parity tests; preserve domain rules |
| F-003 | Label objects and geometry | text, image, shape, line, border, layers and layout docs/tests | Port domain calculations; redesign presentation |
| F-004 | QR generation | QR module, output fixtures and code tests | Port/replace engine only after decoder parity |
| F-005 | Barcode generation | barcode engine, sizing, dot geometry, decode and options tests | Port domain rules; benchmark/verify engines |
| F-006 | Data import and mapping | Excel import modules, mapping tests, Excel standards | Rebuild staged import adapter and preserve mapping behaviour |
| F-007 | Batch/range generation | generator core, run fixtures, capacity and batch tests | Port domain/application rules |
| F-008 | Proof/check and approval | proof lifecycle reports, proof gate/check modules, job-flow standard | Rebuild as explicit domain lifecycle |
| F-009 | Print set / job history | job bundle, job runner/store, print-job reports and tests | Rebuild with durable, versioned state |
| F-010 | Native printing / PDF | desktop Kit, print core, printer resolution, PDF and print tests | New adapter behind port; preserve output evidence |
| F-011 | Backup / restore | desktop backup core and migration fixtures | Rebuild with versioned, validated, recoverable format |
| F-012 | Licensing / trial | licence gate, crypto, hardware identity, trial label logic | Isolate and threat-model; owner approval required |
| F-013 | Logging / support bundle | app-log, problem-report, report ZIP, support APIs | Rebuild privacy-first diagnostics |
| F-014 | Themes / design tokens | design system docs, Kit components/tokens | Reuse standards after compatibility review |
| F-015 | Data grid / table | grid API, grid standards and extensive grid tests | Evaluate reuse versus replacement; preserve behaviour |
| F-016 | Accessibility / keyboard | accessibility, NVDA, interaction, focus and live-region standards/tests | Mandatory parity and improvement work |
| F-017 | Window / display integration | desktop Kit, display manager and tests | Reuse reviewed adapter or replace behind port |
| F-018 | Project settings / workspace | settings, workspace, designs, sheet and layout modules | Map persistence model before migration |

## 2. Critical end-to-end journeys to preserve

1. Create or open a list/table and import or enter data.
2. Create a label design for the current table and bind fields.
3. Edit label content, geometry, text, images, codes and layout.
4. Select labels for the current job and configure run generation.
5. Generate/check a run and freeze the exact output snapshot.
6. Print or save PDF from the frozen print set.
7. Detect changes that make a run stale and require the defined remake/change path.
8. Reopen saved projects/designs and recover from backup.
9. Manage licence/trial state without exposing signing secrets.
10. Diagnose printer/app failures and create a user-controlled support bundle.

## 3. Cross-cutting invariants to verify

- A label design is associated with its table; field matching is explicit and missing fields are errors, not silent fallback.
- Current job/table context must be consistent across Data, Design, Generator and Print.
- The approved run/print set is frozen; printing must not silently render mutable live state.
- Staleness rules must be deterministic and visible.
- The output checked must match the output submitted.
- Printer DPI, page/media size, scaling, margins, orientation and barcode quiet zones are explicit.
- Physical print completion must not be claimed solely from a successful OS submission.
- Imported content is untrusted and staged/validated before it affects project state.
- Backup restore must detect unsupported/newer/corrupt formats and must not silently discard data.
- Licence/trial enforcement belongs in trusted main-process code; private signing keys remain outside the app/repository.
- UI accessibility, keyboard use, themes, density and display scaling are part of product behaviour.

These are candidate invariants derived from inspected standards. Each must be confirmed against implementation and tests before becoming a final domain contract.

## 4. Feature inventory completion fields

For each feature, add:
- exact source files and commit;
- screen entry point and user journey;
- input/output contract;
- domain rules and validation;
- persistence/data shape;
- dependencies and licence;
- current tests and gaps;
- migration disposition and rationale;
- target context/use case/port;
- acceptance tests and parity evidence;
- owner decision for retire/defer or behaviour change.

## 5. Priority for deeper discovery

1. Job/run/approval/print-set lifecycle.
2. Label document model, units, geometry, fonts, assets and serialization.
3. QR/barcode encoding and print-dot rendering.
4. Data tables, Excel import and mapping.
5. Persistence, backup and restore.
6. Electron IPC and desktop capabilities.
7. Licensing/trial/update and secret boundaries.
8. Design system, accessibility and remaining UI workflows.

No capability is approved for retirement by this inventory.
