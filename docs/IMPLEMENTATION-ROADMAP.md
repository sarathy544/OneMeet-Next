# OneMeet Next — Implementation Roadmap

## Operating rule

Proceed in small evidence-backed phases. Architecture and toolchain ADRs are accepted. The first executable foundation slice is committed. Source repositories remain read-only and private source code is not copied into this public repository.

## Phase 0 — Foundation documentation

**Status: Complete**

- repository-wide AI instructions;
- constitution and logical architecture;
- migration strategy;
- AI workflow, quality gates and security baseline;
- initial source baseline and architecture ADRs.

## Phase 1 — Source audit and inventory

**Status: In progress**

Completed:
- recursive trees and source baselines recorded;
- V3 controls audit (about 200 findings) transferred as requirements;
- Web Kit 3.1.1 manifest compared: all 677 files/hashes match current Kit;
- Desktop Kit 0.14.0 compared with 0.19.0: 15 identical, 5 changed and 16 additional files;
- Electron shell, preload, CSP, IPC guard, payload validator, IndexedDB store and backup format inspected;
- latest print workflow conflicts resolved in favour of the newer owner instruction;
- initial capability inventory, domain lifecycle and reuse candidates recorded.

Remaining:
- map every IPC handler and exposed preload method;
- map persisted entities, file formats and migration paths;
- trace job/run/frozen-output/print lifecycle through implementation and tests;
- trace label geometry/rendering and code generation;
- map all third-party dependencies and licences;
- identify source tests by feature and known blocked/failing baselines;
- inspect all Git history/ref exposure for accidental secrets before any public source migration.

## Phase 2 — Architecture validation

**Status: architecture decisions accepted; initial shell and pure domain/application slice implemented.**

Accepted:
- Electron + browser-native HTML/CSS/ES modules;
- no React in the initial foundation;
- strict TypeScript checking, with a temporary JSDoc-typed JavaScript bootstrap;
- IndexedDB behind repository ports;
- Node built-in tests and Playwright for browser/E2E;
- pinned Electron 44.7.0 and TypeScript 7.1.2.

Implemented in the first slice:
- secure custom app protocol and renderer root checks;
- strict CSP and deny-by-default permissions;
- narrow preload bridge and sender/frame/origin validation;
- measurement parsing, label-design validation and mm-to-dot conversion;
- application use case behind a repository port.

Remaining:
- Electron runtime launch and IPC integration tests;
- Electron runtime launch and IPC integration tests;
- Windows packaged smoke test;
- Kit Desktop 0.14 → 0.19 compatibility;
- persistence/import prototype;
- editor geometry and print-rendering prototype.

## Phase 3 — Foundation implementation

**Status: initial code slice committed; CI PASS on `060c53cd87dfa6e489bdc1bd32330458a411f470`.**

Committed:
- npm manifest and package lock;
- least-privilege CI workflow;
- secure Electron main/preload shell;
- browser-native starter renderer;
- domain/application primitives;
- focused domain, application, path-security and Electron static security tests.

Next:
1. complete and correct CI results;
2. validate Electron shell on Windows;
3. add runtime-validated IPC contracts for future capabilities;
4. implement persistence repository adapter and versioned migrations;
5. implement import staging and backup/restore;
6. add structured error and redacted diagnostics model;
7. evaluate OneMeet Kit Web 3.1.1 integration and Desktop Kit compatibility.

## Phase 4 — Core product migration

Recommended order:
1. label document model and canonical geometry;
2. data tables and mapping/import;
3. QR/barcode generation and independent verification;
4. job/run/frozen print set;
5. PDF/native printing adapter;
6. save/open/backup/restore;
7. licensing/trial and update security;
8. remaining UI, accessibility and support workflows.

Reorder only when dependency analysis justifies it.

## Phase 5 — Verification and release

- focused tests at each implementation step;
- full suite at an agreed promotion/release gate;
- independent review for security-sensitive changes;
- Windows installer and runtime smoke tests;
- physical printer and independent QR/barcode scan acceptance;
- migration/backup/restore evidence;
- owner sign-off before release.

## Completion report

Every phase reports changed files, exact source SHAs, decisions, commands run, PASS/FAIL/NOT RUN/BLOCKED status, untested physical behaviour, risks, and next action.
