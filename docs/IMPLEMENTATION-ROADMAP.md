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

**Status: initial pass complete; deep audit remains.**
- recursive trees and source baselines recorded;
- selected Kit and V3 instructions/manifests/package metadata inspected;
- Electron shell, preload, CSP, IPC guard, payload validator and test runner inspected;
- initial capability inventory and reuse candidates recorded.

Remaining work:
- map every IPC handler and exposed preload method;
- map persisted entities, file formats and migration paths;
- trace job/run/approval/print lifecycle through implementation and tests;
- trace label geometry/rendering and code generation;
- map all third-party dependencies and licences;
- identify source tests by feature and known blocked/failing baselines;
- inspect all Git history/ref exposure for accidental secrets before any public source migration.

## Phase 2 — Architecture validation

- compare renderer approaches (Kit-compatible JS vs React/TS);
- validate Electron shell and preload contract;
- validate domain/application package boundaries;
- prototype persistence and import pipeline using synthetic V3 data;
- prototype label geometry and print rendering;
- record decision evidence and owner-approved ADR.

## Phase 3 — Foundation implementation

Only after Phase 2 approval:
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
4. job/run/approval/frozen print set;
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
