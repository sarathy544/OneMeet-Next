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

**Status: Initial architecture validated by automated checks, high-severity dependency audit and Windows Electron/IndexedDB smoke; packaged/manual validation remains.**

Accepted:
- Electron + browser-native HTML/CSS/ES modules;
- no React in the initial foundation;
- strict TypeScript checking, with a temporary JSDoc-typed JavaScript bootstrap;
- IndexedDB behind repository ports;
- Node built-in tests and Playwright for browser/E2E;
- pinned Electron 44.13.3 and TypeScript 7.1.2.

Implemented:
- secure custom app protocol, renderer-root and realpath checks;
- strict CSP, deny-by-default permissions, blocked external navigation/redirects/popups/webviews;
- narrow preload bridge and sender/frame/origin validation;
- measurement parsing, label-design validation and mm-to-dot conversion;
- application use case behind a repository port;
- IndexedDB design repository with versioned store creation, validation, add-only writes and safe failure codes.

Remaining:
- negative IPC integration tests and manual interactive GUI review;
- packaged Windows/ASAR smoke test;
- Kit Desktop 0.14 → 0.19 compatibility;
- persistence migration, import staging and backup/restore;
- editor geometry and print-rendering prototype.

## Phase 3 — Foundation implementation

**Status: First working label-design slice committed; CI PASS on `8d537428b6c4a1eb52fa87fb3556c7648f51fc75` (44 tests, 0 vulnerabilities).**

Committed:
- npm manifest and lockfile;
- least-privilege Linux and Windows CI jobs;
- secure Electron main/preload shell and browser-native starter renderer;
- domain/application primitives and explicit design repository port;
- IndexedDB design repository adapter with validated list/read and add-only write;
- first UI flow to create/list a design and verify persistence after renderer reload;
- strict typecheck and focused domain, application, persistence, path-security and Electron tests (44 PASS).

Next:
1. add manual interactive GUI review and deeper IPC integration tests;
2. validate packaged Windows build and ASAR path behaviour;
3. add versioned persistence migrations and project schema registry;
4. implement staged import and backup/restore;
5. add structured error and redacted diagnostics model;
6. evaluate OneMeet Kit Web 3.1.1 integration and Desktop Kit compatibility.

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
