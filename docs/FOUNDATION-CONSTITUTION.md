# OneMeet Next — Foundation Constitution

**Purpose:** establish a stable, secure, maintainable foundation for the OneMeet product family before migrating product features.

## 1. Non-negotiable principles

1. **Product behaviour is valuable; legacy implementation is not automatically the target.** Preserve verified user workflows while redesigning internals where justified.
2. **One source of truth.** Avoid duplicated business rules, configuration, design tokens, and data definitions.
3. **Clear boundaries.** Separate domain, application orchestration, infrastructure adapters, and presentation.
4. **Dependency inversion.** Domain and application policies must not depend on UI frameworks, Electron, storage engines, or hardware SDKs.
5. **Security by default.** Least privilege, explicit validation, safe defaults, and auditable privileged operations.
6. **Evidence over assertion.** Every quality claim must be backed by reproducible checks or recorded manual evidence.
7. **Incremental migration.** Migrate small, testable capabilities; maintain traceability to source behaviour.
8. **Model neutrality.** Instructions and workflows must work across AI vendors and tools.
9. **Maintainability before novelty.** Choose the simplest architecture that meets demonstrated product needs.
10. **Owner-controlled decisions.** Material product, architecture, security, and release decisions require owner approval.

## 2. Architectural style

Use a modular monolith as the default. Organise code by business capability with explicit internal boundaries. Avoid distributed services unless scale, deployment, isolation, or integration needs prove they are necessary.

Candidate bounded contexts:
- Label Design — document dimensions, units, objects, layers, alignment, typography, templates.
- Data Sources & Import — spreadsheet/CSV input, mapping, validation, batch records.
- Codes — QR, barcode symbologies, encoding, rendering, verification.
- Proof & Validation — preview, layout validation, scan/readability checks.
- Print — printer discovery, capabilities, jobs, status, retries, diagnostics.
- Files & Projects — project lifecycle, assets, import/export, backup/restore.
- Identity & Licensing — only after current behaviour and threat model are documented.
- Platform — desktop integration, filesystem, update, logging, operating-system adapters.

These are discovery candidates, not a mandate to create a separate package for every context.

## 3. Layer rules

- **Domain:** business concepts, invariants, policies, and domain services. No framework or I/O dependencies.
- **Application:** use cases, orchestration, transaction boundaries, and ports.
- **Infrastructure:** implementations of persistence, filesystem, printer, import/export, and platform ports.
- **Presentation:** Renderer UI and view state. It calls application-facing interfaces; it does not own business rules.
- **Electron shell:** main process owns privileged capabilities; preload exposes a narrow API; renderer is untrusted.

Dependencies point inward. Cross-context communication uses explicit application interfaces or contracts, not hidden imports into another context's internals.

## 4. Type and contract discipline

- Strict TypeScript for new application code.
- Avoid `any`; use `unknown` at untrusted boundaries and narrow it through runtime validation.
- Define shared contracts once and version externally persisted or cross-process formats.
- Keep units explicit (for example mm, px, DPI) and conversions centralised.
- Model failure states explicitly; do not silently coerce invalid values.
- Use stable identifiers and deterministic serialisation where reproducibility matters.

## 5. UI and design system

- Establish shared design tokens for colour, typography, spacing, density, borders, elevation, and motion.
- Support light/dark and client-specific themes through tokens, not scattered hard-coded values.
- Provide keyboard operation, visible focus, semantic labels, sufficient contrast, and accessible error messages.
- Target WCAG 2.2 AA where applicable.
- Keep editor canvas, toolbars, inspectors, data panels, and preview responsibilities separate.
- Do not lock in a component library until a small representative UI spike evaluates accessibility, theming, density, bundle size, and maintainability.

## 6. Persistence and data

Do not select a database solely from familiarity. First inventory V3 data, volume, query patterns, offline requirements, import/export, recovery, and compatibility needs. The chosen adapter must support schema migrations, integrity checks, backup/restore, and testable repositories.

Never couple domain entities directly to database row shapes. Never silently discard unknown fields or unsupported content during import.

## 7. Printing and physical-world behaviour

Printing is an external side effect with uncertain outcomes. Model job states such as queued, submitted, completed, failed, and unknown. A successful operating-system submission is not proof that a physical label was printed. Provide diagnostics and avoid blind duplicate retries when outcome is unknown.

Validate dimensions, DPI, scaling, margins, orientation, barcode quiet zones, and QR readability. Physical acceptance on representative printers and media is required before release claims.

## 8. Quality and delivery

Every feature needs acceptance criteria, unit tests for business rules, integration tests for adapters/contracts, and end-to-end coverage for critical workflows. Security-sensitive paths need explicit negative tests. Use dependency scanning, licence review, and an SBOM in release preparation.

## 9. Definition of Done

A change is done only when:
- acceptance criteria are met;
- architecture boundaries remain intact;
- relevant tests and checks have been run and reported honestly;
- errors and edge cases are handled;
- security/privacy impact is reviewed;
- documentation and migration notes are updated;
- no secrets or private data are introduced;
- owner approval is obtained where required.
