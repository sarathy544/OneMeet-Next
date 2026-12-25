# OneMeet Next

OneMeet Next is the new foundation for the OneMeet product family. This repository starts with architecture, engineering governance, security, quality gates, and AI-agent operating rules before product features are migrated.

**Status:** Foundation bootstrap. Product implementation and feature migration have not yet been declared complete.

## Source baselines

| Source | Baseline | Policy |
|---|---|---|
| OneMeet QR Code | branch `v3`, commit `ee229ff0d9509e26a29d6d4eca3fe6d1cff72eec` | Primary product-behaviour reference; read-only |
| OneMeet Kit | `master` at migration discovery time | Current reusable standards/reference; read-only |
| OneMeet Kit Old | historical branch/reference | Historical comparison only; read-only |

Reconfirm and record exact commit SHAs before each migration wave. Do all new work in this repository. Do not modify source repositories.

## Read order

1. [AGENTS.md](AGENTS.md) — mandatory instructions for every AI and contributor.
2. [Foundation Constitution](docs/FOUNDATION-CONSTITUTION.md) — non-negotiable engineering principles.
3. [Architecture](docs/ARCHITECTURE.md) — target logical architecture and boundaries.
4. [Migration Strategy](docs/MIGRATION-STRATEGY.md) — safe feature-by-feature migration.
5. [AI Engineering Workflow](docs/AI-ENGINEERING-WORKFLOW.md) — model-agnostic execution process.
6. [Quality Gates](docs/QUALITY-GATES.md) and [Security Baseline](docs/SECURITY-BASELINE.md).
7. [Architecture decisions](docs/decisions/) — accepted and proposed decisions.\n8. [Source Repository Audit](docs/audit/SOURCE-REPOSITORY-AUDIT.md) — inspected source baselines and findings.\n9. [V3 Feature Inventory](docs/audit/V3-FEATURE-INVENTORY.md) — first capability map.\n10. [Reuse Candidates](docs/audit/REUSE-CANDIDATES.md) — Kit and V3 reuse review.\n11. [Implementation Roadmap](docs/IMPLEMENTATION-ROADMAP.md) — phases and exit evidence.

## Technology direction

The initial direction is a desktop-first Electron application with React and strict TypeScript, using a modular monolith and framework-independent domain/application packages. This is a **proposed direction**, not permission to install dependencies or generate the full application skeleton. See ADR-0002; validate the choices with documented spikes before implementation.

## Repository safety

This repository was temporarily made public for setup and review. Public visibility does not provide unlimited GitHub Actions, CI, or runner usage. Assume every committed byte is public and may remain in history. Never commit credentials, signing keys, customer data, private logs, production databases, or confidential assets.

## Current scope

The first milestone establishes governance and architecture documentation. It does not claim that the legacy application has been fully audited, that feature parity exists, or that any test suite has passed. Record evidence for every later implementation and migration claim.
