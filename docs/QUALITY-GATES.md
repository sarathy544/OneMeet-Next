# Quality Gates

Quality gates apply to product code, tooling, packaging, and migration work. A gate may be tailored to a change, but skipped checks must be stated with reasons.

## Gate 0 — Requirements and design

- User outcome and acceptance criteria are explicit.
- Scope, non-goals, assumptions, and failure cases are recorded.
- Architecture/security/data impact is classified.
- Required ADR or owner approval is complete.

## Gate 1 — Static quality

- TypeScript strict checks (once the TS toolchain is adopted).
- Lint and formatting checks.
- No unexplained type escapes, dead code, debug output, or unsafe casts.
- Dependency and licence changes reviewed.
- Architecture dependency rules checked.

## Gate 2 — Unit tests

- Domain invariants and calculations.
- Validation and error mapping.
- Deterministic geometry, encoding options, and data transformations.
- Edge cases and invalid input.

## Gate 3 — Integration tests

- Application use cases with adapters.
- Persistence migrations and transaction behaviour.
- Import/export compatibility.
- IPC contract and sender/payload validation.
- Printer adapter mapping and failure behaviour.

## Gate 4 — End-to-end tests

- Critical user journeys from project creation through proof and output.
- Data import and mapping.
- QR/barcode creation and validation.
- Save, reopen, export, and recovery.
- Keyboard and accessibility-critical flows.

## Gate 5 — Security and privacy

- Threat-model updates for changed boundaries.
- Negative tests for malicious or malformed inputs.
- Dependency vulnerability review.
- Secret scanning and sensitive-data review.
- Electron configuration and IPC audit.
- File import and path handling tests.

## Gate 6 — Release readiness

- Full agreed automated suite.
- Build and installer smoke tests on supported Windows environments.
- Version, changelog, migration and rollback notes.
- Dependency inventory/SBOM and licence review.
- Backup/restore evidence.
- Owner approval.

## Gate 7 — Physical acceptance

Required for printing-related release claims:
- representative printer models and drivers;
- target media sizes and DPI;
- dimensions and scaling verified;
- QR/barcode scanned by independent devices/readers;
- repeatability and failure/recovery documented.

## Test strategy

Prefer a test pyramid: many fast unit tests, focused integration tests, and a smaller set of high-value E2E tests. Use synthetic fixtures. Coverage is a diagnostic signal, not a substitute for meaningful assertions; do not set an arbitrary coverage percentage as the only quality criterion.

## CI and repository protection

When CI is introduced:
- run checks on pull requests and protected branches;
- use least-privilege workflow permissions;
- pin third-party actions to reviewed immutable SHAs;
- avoid exposing secrets to untrusted fork code;
- cache safely and avoid placing credentials in logs;
- keep required checks deterministic and documented.

A test is PASS only when it actually ran and passed. Report NOT RUN or BLOCKED accurately.
