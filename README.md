# OneMeet Next

OneMeet Next is the new foundation for the OneMeet product family. Work proceeds in evidence-backed phases: governance, source audit, architecture validation, secure foundation, then product migration.

**Status:** The first working product slice is committed: create and list label designs with local IndexedDB persistence. It includes a secure Electron shell, narrow preload bridge, domain/application primitives, strict typechecking and automated tests. Product feature parity is not claimed.

## Source baselines

| Source | Baseline | Policy |
|---|---|---|
| OneMeet QR Code | V3 commit `ee229ff0d9509e26a29d6d4eca3fe6d1cff72eec` | Primary product-behaviour reference; read-only |
| OneMeet Kit | `master`, inspected tree `8e518192b0a0469a54c61cb5a4fd964f20e4fbf4` | Current standards/reuse reference; read-only |
| OneMeet Kit Old | `feat/ocr`, inspected tree `01ec07f0dd3708cdf5f58029bafaa2108385e5d5` | Historical comparison only |

Reconfirm and record SHAs before each migration wave. All implementation belongs in this repository. Do not modify source repositories.

## Read order

1. [AGENTS.md](AGENTS.md) — mandatory model-agnostic instructions.
2. [Foundation Constitution](docs/FOUNDATION-CONSTITUTION.md) — engineering principles.
3. [Architecture](docs/ARCHITECTURE.md) — logical architecture and boundaries.
4. [Domain Model](docs/architecture/DOMAIN-MODEL.md) — target business model.
5. [Build and Toolchain Baseline](docs/architecture/BUILD-AND-TOOLCHAIN.md).
6. [Persistence and File Formats](docs/architecture/PERSISTENCE-AND-FILE-FORMATS.md).
7. [Printing and Preflight](docs/architecture/PRINTING-AND-PREFLIGHT.md).
8. [Electron IPC Contract](docs/architecture/ELECTRON-IPC-CONTRACT.md).
9. [Editor Interaction Contract](docs/architecture/EDITOR-INTERACTION-CONTRACT.md).
10. [Electron Shell Threat Model](docs/architecture/ELECTRON-SHELL-THREAT-MODEL.md).
11. [Migration Strategy](docs/MIGRATION-STRATEGY.md) — safe feature migration.
12. [AI Engineering Workflow](docs/AI-ENGINEERING-WORKFLOW.md) — model-agnostic workflow.
13. [Quality Gates](docs/QUALITY-GATES.md) and [Security Baseline](docs/SECURITY-BASELINE.md).
14. [Architecture decisions](docs/decisions/) — accepted and proposed decisions.
15. [Source Repository Audit](docs/audit/SOURCE-REPOSITORY-AUDIT.md).
16. [V3 Feature Inventory](docs/audit/V3-FEATURE-INVENTORY.md).
17. [Reuse Candidates](docs/audit/REUSE-CANDIDATES.md).
18. [Electron/Data Boundary Map](docs/audit/ELECTRON-DATA-BOUNDARY-MAP.md).
19. [Domain Lifecycle Map](docs/audit/DOMAIN-LIFECYCLE-MAP.md).
20. [V3 Controls Audit Transfer](docs/audit/V3-CONTROLS-AUDIT-TRANSFER.md).
21. [Kit Compatibility Report](docs/audit/KIT-COMPATIBILITY-REPORT.md).
22. [Test Baseline and Evidence](docs/audit/TEST-BASELINE-AND-EVIDENCE.md).
23. [Decision Conflict Register](docs/audit/DECISION-CONFLICT-REGISTER.md).
24. [Implementation Roadmap](docs/IMPLEMENTATION-ROADMAP.md).

## Technology direction

Electron is the desktop runtime. The target renderer strategy is browser-native HTML/CSS and ES modules with OneMeet Kit 3 components/tokens; React is not part of the initial foundation. The current starter screen is a small placeholder and does not yet import Kit assets. The domain/application bootstrap uses JSDoc modules checked with TypeScript strict settings; new substantial modules should use `.ts`. See ADR-0005 and ADR-0008.

## Run the foundation locally

1. Install Node.js 22.12 or newer (Electron 44.13.3 baseline).
2. Run `npm ci`.
3. Run `npm test` and `npm run typecheck`.
4. Run `npm start` to launch the Electron shell.
5. Run `npm run smoke:electron` to verify the renderer/preload IPC handshake and create/list/reload persistence in a headless Electron session.

## Repository safety

This repository is public. Assume every committed byte is public and may remain in Git history. The source repositories inspected for this audit were private. Do not copy private source code, confidential assets, signing material, customer data, private logs, or production databases here. Public visibility does not provide unlimited GitHub Actions or runner usage.

## Verification status

GitHub Actions run `51769579199` completed successfully on commit `8d537428b6c4a1eb52fa87fb3556c7648f51fc75`:
- locked dependency installation — PASS;
- `npm audit --audit-level=high` — PASS, 0 vulnerabilities;
- strict TypeScript/JSDoc typecheck — PASS;
- automated tests — **44/44 PASS**;
- Windows Electron 44.13.3 runtime smoke — PASS;
- UI creates a design, lists it from IndexedDB, reloads the renderer and confirms the design persists — PASS.

Production installer/ASAR validation, manual interactive GUI review, physical printer testing and QR/barcode scan acceptance remain NOT RUN.
