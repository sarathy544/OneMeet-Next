# OneMeet Next — Source Repository Audit

- Audit date: 2026-12-25
- Status: Initial repository/tree and selected-file audit; not a complete line-by-line security or behaviour audit.
- Destination: `sarathy544/OneMeet-Next`, branch `main`
- Source repositories were read only.

## 1. Pinned source baselines inspected

| Source | Ref inspected | Commit/tree SHA | Visibility |
|---|---|---|---|
| OneMeet QR Code | V3 commit | `ee229ff0d9509e26a29d6d4eca3fe6d1cff72eec` | Private |
| OneMeet Kit | `master` | `8e518192b0a0469a54c61cb5a4fd964f20e4fbf4` | Private |
| OneMeet Kit Old | `feat/ocr` | `01ec07f0dd3708cdf5f58029bafaa2108385e5d5` | Private |

The SHAs above identify the inspected Git tree/commit baselines. Reconfirm before a later migration wave. No source repository was modified.

## 2. V3 repository shape

At the inspected V3 baseline:
- 1,335 tracked files in the recursive tree.
- 290 JavaScript-family files under `tests/` (includes test helpers and browser harness files; this is not a count of passed tests).
- 50 files under `Custom Label/app/js/`.
- 13 files under `Custom Label/app/modules/`.
- 260 files under `Custom Label/kit/components/`.
- 64 Markdown files under `docs/design/`.

The application is an Electron desktop product with a JavaScript/HTML/CSS renderer and Node/Electron desktop integration. The root package is `custom-label-standalone` version 3.0.0, with Electron 44.7.0, Node engine >=20, ESLint 10.17.0, `@electron/asar` 4.3.4, `@electron/fuses` 2.1.3, and SheetJS `xlsx ^0.18.5`. The root lockfile is lockfileVersion 3. These are observed source declarations, not a recommendation to copy the versions without review.

The source has explicit test-runner commands, golden output fixtures, barcode decoder/geometry tests, print and job tests, Excel import tests, IPC/CSP tests, persistence/backup tests, and UI/Kit standards tests. Do not infer that all tests pass: no test suite was run during this remote source inspection.

## 3. Existing architecture strengths

### Desktop shell and trust boundary
The V3 desktop shell delegates shared Electron capabilities to its desktop Kit. The inspected implementation includes:
- a custom `app://` origin and a page-root serving boundary;
- a Content Security Policy in the desktop Kit;
- context isolation and a narrow preload bridge;
- an IPC guard that checks the sender frame and app origin;
- runtime payload validation for print and file calls;
- external navigation handling and permission policy in the shared shell;
- a project-specific main process for licensing/output gating, trial accounting, backup, workbook import, logging, and support reports.

These are meaningful existing assets. The new architecture must preserve or improve them, not replace them with a less constrained generic Electron scaffold.

### Shared OneMeet Kit
The inspected current Kit is more recent than the V3 desktop Kit baseline:
- current Kit desktop version: 0.19.0;
- V3 embedded desktop Kit manifest: 0.14.0.
The Kit also contains web, phone, server, project-setup, project guard/test tooling, and documented reuse/versioning rules. Its own `AGENTS.md`, `START-HERE.md`, `HOW-WE-WORK.md`, `PRINCIPLES.md`, and `web/STANDARD.md` are important references.

Do not copy a Kit folder manually or silently upgrade V3's embedded Kit. Reuse must go through a compatibility review, pinned source version, manifest integrity, and focused regression evidence.

### Product and design knowledge
V3 contains detailed design standards and product-flow documents, including label flow, job flow, barcode sizing, DPI adaptation, editor, grid, accessibility, interaction, tokens, and design-system rules. Treat these as product requirements and decision evidence, not merely historical documentation.

## 4. Important product workflows discovered

The inspected job-flow standard describes a current-job model with one job per table and the workflow Data → Design → Generator → Print. A generated run is frozen/derived; approval creates a print set, and the print flow uses that approved set. The source also records explicit rules for stale approvals, copies, sheet arrangement, change/reapproval, and print history.

Other clearly represented capability areas include:
- Custom Label Lists and QR Label Editor;
- label design, object/layout editing, templates and assets;
- QR and barcode generation, sizing, encoding and verification;
- Excel/CSV import and data mapping;
- batch/range/copy generation;
- proof/check and print-set lifecycle;
- printer discovery, DPI/resolution, PDF and native printing;
- backup/restore and project/design persistence;
- licensing, hardware identity and trial limits;
- logging, support bundle and diagnostics;
- themes, tokens, accessibility, grid/table behaviour and keyboard interactions.

The full inventory is tracked separately in `V3-FEATURE-INVENTORY.md`.

## 5. Risks and review items

These are items requiring targeted follow-up; they are not all confirmed vulnerabilities.

1. **Technology mismatch risk:** V3 and the current Kit are JavaScript-first. A forced React rewrite would make much existing UI/Kit code non-reusable and create a large parity burden. React + TypeScript must be justified by a representative spike, not assumed.
2. **Kit version gap:** V3 embeds desktop Kit 0.14.0 while current Kit master declares 0.19.0. Compare changes and migration notes before selecting any upgrade.
3. **Dependency review:** the source declares `xlsx ^0.18.5`. Run a current vulnerability and licence review against the exact lockfile resolution before reuse. No current advisory conclusion is asserted by this audit.
4. **Electron IPC inventory:** the shared guard is a strong baseline, but every project-specific handler and every exposed preload method must be mapped and individually reviewed.
5. **Print outcome semantics:** source documentation distinguishes approved/frozen output and records that Windows physical completion is not necessarily proven by submission. Preserve this uncertainty in the new domain model.
6. **Licensing/signing material:** V3 tree contains a `Key Maker (PRIVATE)` source folder but the inspected tree path list did not contain a `private-key.json`, `.pem`, `.p12`, `.pfx`, or keystore file. Do not infer that no secret exists in Git history or other refs. Keep all private signing material outside repositories.
7. **Source confidentiality:** all three source repositories were private during this check. OneMeet Next was public at the time of the prior repository check. Do not copy private source code or confidential assets into a public destination until repository visibility and rights are reviewed. This audit records findings and architecture requirements, not copied source implementation.

## 6. Audit limits

This pass inspected recursive repository trees and selected core instructions, manifests, package metadata, Electron shell/preload/security modules, test runner, and product/design standards. It did not:
- execute or reproduce the application;
- install dependencies;
- run tests, lint, build, or security scanners;
- inspect every source file or every IPC handler;
- inspect every Git ref or historical commit for secrets;
- test physical printers, barcode scanners, or Windows packaging;
- prove feature parity or production readiness.

Next audit work must be scoped by capability and include source file references, behaviour examples, test mapping, and explicit evidence.
