# OneMeet Next — Implementation Roadmap

## Operating rule

Proceed in small evidence-backed phases. Do not start product implementation until the architecture/toolchain ADR is accepted. Source repositories remain read-only.

## Phase 0 — Foundation documentation

**Status: complete for initial bootstrap.**
- repository-wide AI instructions;
- constitution and logical architecture;
- migration strategy;
- AI workflow, quality gates and security baseline;
- initial source baseline ADRs.

## Phase 1 — Source audit and inventory

**Status: initial audit and key architecture evidence recorded; detailed feature tracing remains.**
- recursive trees and source baselines recorded;
- V3 controls audit (about 200 findings) transferred as requirements;
- Web Kit 3.1.1 manifest compared: all 677 files/hashes match current Kit;
- Desktop Kit 0.14.0 compared with 0.19.0: 15 identical, 5 changed and 16 additional files;
- Electron shell, preload, CSP, IPC guard, payload validator, IndexedDB store and backup format inspected;
- latest print workflow conflicts resolved in favour of the newer owner instruction;
- initial capability inventory, domain lifecycle and reuse candidates recorded.

Remaining work:
- map every IPC handler and exposed preload method;
- map persisted entities, file formats and migration paths;
- trace job/run/approval/print lifecycle through implementation and tests;
- trace label geometry/rendering and code generation;
- map all third-party dependencies and licences;
- identify source tests by feature and known blocked/failing baselines;
- inspect all Git history/ref exposure for accidental secrets before any public source migration.

## Phase 2 — Architecture validation

**Direction accepted:** Electron + browser-native HTML/CSS/ES modules using OneMeet Kit 3.1.1; no React in the initial foundation; strict TypeScript for new domain/application code; IndexedDB behind repository ports; Node built-in tests and Playwright for browser/E2E. See ADR-0005 through ADR-0007.

Remaining validation: secure Electron shell and preload contract; Kit Desktop 0.14 → 0.19 compatibility; synthetic persistence/import prototype; label geometry and print rendering; Windows packaging. Record exact evidence before calling the foundation validated.

## Phase 3 — Foundation implementation

Proceed with original, non-confidential OneMeet Next code. Do not copy private source code or Kit files while this repository is public. Keep the first implementation small and testable:
- repository toolchain and lockfile;
- CI with least privilege;
- secure Electron shell and narrow preload;
- runtime-validated contracts;
- domain/application skeleton;
- architecture boundary tests;
- logging and error model;
- persistence migration framework.

## Phase 4 — Core product migration

Recommended order:
1. label document model and geometry;
2. data tables and mapping/import;
3. QR/barcode generation and verification;
4. job/run/frozen print set;
5. PDF/native printing adapter;
6. save/open/backup/restore;
7. licensing/trial and update security;
8. remaining UI, accessibility and support workflows.

Reorder only when dependency analysis justifies it.

## Phase 5 — Verification and release

- focused tests at each implementation step;
- full suite only at an agreed promotion/release gate or explicit owner instruction;
- independent review for security-sensitive changes;
- Windows installer and runtime smoke tests;
- physical printer and independent QR/barcode scan acceptance;
- migration/backup/restore evidence;
- owner sign-off before release.

## Completion report

Every phase reports changed files, exact source SHAs, decisions, commands run, PASS/FAIL/NOT RUN/BLOCKED status, untested physical behaviour, risks, and next action.
