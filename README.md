# OneMeet Next

OneMeet Next is the new foundation for the OneMeet product family. The repository is being built in evidence-backed phases: governance, source audit, architecture validation, secure foundation, then product migration.

**Status:** Foundation documentation and initial source audit committed. No product implementation or feature parity is claimed yet.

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
4. [Migration Strategy](docs/MIGRATION-STRATEGY.md) — safe feature migration.
5. [AI Engineering Workflow](docs/AI-ENGINEERING-WORKFLOW.md) — model-agnostic workflow.
6. [Quality Gates](docs/QUALITY-GATES.md) and [Security Baseline](docs/SECURITY-BASELINE.md).
7. [Architecture decisions](docs/decisions/) — decisions and proposals.
8. [Source Repository Audit](docs/audit/SOURCE-REPOSITORY-AUDIT.md).
9. [V3 Feature Inventory](docs/audit/V3-FEATURE-INVENTORY.md).
10. [Reuse Candidates](docs/audit/REUSE-CANDIDATES.md).
11. [Electron/Data Boundary Map](docs/audit/ELECTRON-DATA-BOUNDARY-MAP.md).
12. [Domain Lifecycle Map](docs/audit/DOMAIN-LIFECYCLE-MAP.md).
13. [V3 Controls Audit Transfer](docs/audit/V3-CONTROLS-AUDIT-TRANSFER.md).\n14. [Kit Compatibility Report](docs/audit/KIT-COMPATIBILITY-REPORT.md).
13. [Decision Conflict Register](docs/audit/DECISION-CONFLICT-REGISTER.md).
14. [Implementation Roadmap](docs/IMPLEMENTATION-ROADMAP.md).

## Technology direction

Electron is the desktop runtime. The initial renderer strategy is browser-native HTML/CSS and ES modules using OneMeet Kit 3 components/tokens; React is not part of the initial foundation. New domain/application modules use strict TypeScript, with incremental JSDoc/TypeScript migration for existing JavaScript. See ADR-0005. Domain and application logic remain independent of the renderer and Electron.

## Repository safety

This repository is public. Assume every committed byte is public and may remain in Git history. The source repositories inspected for this audit were private. Do not copy private source code, confidential assets, signing material, customer data, private logs, or production databases here. Public visibility does not provide unlimited GitHub Actions or runner usage.

## Current verification status

The source audit was performed through repository tree and selected-file inspection. No source test suite, build, dependency scan, physical printer test, or application runtime test has been run as part of that audit. Every later quality claim must state the exact evidence.
