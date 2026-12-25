# Migration Strategy

## 1. Objective

Move OneMeet product capabilities into OneMeet Next while preserving verified user-visible behaviour and improving architecture, security, testability, and maintainability. Migration is performed feature by feature, not by copying entire repositories.

## 2. Source policy

- OneMeet QR Code V3: primary product behaviour reference, pinned baseline commit `ee229ff0d9509e26a29d6d4eca3fe6d1cff72eec`.
- OneMeet Kit: current reusable standards and assets reference; inspect and record exact commit before reuse.
- OneMeet Kit Old: historical comparison only.
- All source repositories remain read-only. All implementation changes happen in OneMeet Next.

Record exact source commit SHAs and the date of inspection in each migration inventory.

## 3. Feature disposition

Every discovered capability receives one explicit disposition:

- **Port:** retain behaviour and migrate implementation with necessary adaptation.
- **Rebuild:** preserve user outcome but redesign implementation.
- **Reuse:** adopt a Kit component/standard after compatibility, licence, security, and maintenance review.
- **Retire:** remove only with owner approval and evidence that the capability is obsolete or unwanted.
- **Defer:** record dependency and reason; do not silently lose it.

## 4. Discovery inventories

Before implementation, inventory:
- features, user journeys, screens, dialogs, shortcuts, settings, and edge cases;
- domain rules and validation behaviour;
- project files, schemas, persistence, import/export, backup, and recovery;
- label geometry, units, fonts, images, templates, layers, and rendering;
- QR/barcode symbologies, payload constraints, options, and verification;
- printers, drivers, DPI, media, margins, scaling, and failure modes;
- licensing, activation, updates, and distribution;
- tests, known defects, and regression evidence;
- assets, dependency versions, licences, and provenance;
- security boundaries, permissions, file handling, and data flows.

Do not treat a feature as understood from its name alone. Capture actual inputs, outputs, constraints, and failure cases.

## 5. Migration waves

| Wave | Focus | Exit evidence |
|---|---|---|
| 0 | Governance and architecture baseline | Constitution, ADRs, security and quality gates approved |
| 1 | V3 and Kit discovery | Inventories, source SHAs, dependency/security review |
| 2 | Secure runtime skeleton | Electron boundary, typed contracts, CI, smoke tests |
| 3 | Domain and application core | Pure domain tests, use-case contracts, architecture checks |
| 4 | Persistence and import/export | Versioned schema, migration and recovery tests |
| 5 | Label design and proof | Geometry, editing, rendering, accessibility and parity evidence |
| 6 | QR/barcode and printing | Decoder tests, printer adapter tests, physical acceptance |
| 7 | Licensing, updates, backup | Threat model, recovery, compatibility and failure tests |
| 8 | Product parity and release | Critical journey E2E, security, packaging, owner sign-off |

Wave order may be adjusted only through a documented plan and owner approval.

## 6. Feature migration record

For each feature, record:
- source file/entry points and source SHA;
- user story and observed behaviour;
- input/output examples using synthetic data;
- rules, constraints, and error states;
- dependencies and assets with licence/provenance;
- disposition and rationale;
- target domain/context and application use case;
- migration plan and compatibility concerns;
- tests and acceptance criteria;
- known gaps and owner decision.

## 7. Data and compatibility

Never overwrite user data during migration. Preserve a tested backup path. Use explicit, versioned migrations with dry-run capability where practical. Detect unsupported or corrupt content and explain the result; do not silently drop it. Test rollback/recovery and repeated migration behaviour.

## 8. Parity and release

A migrated feature is not complete merely because a screen exists. Demonstrate its critical workflows, boundary conditions, keyboard/accessibility behaviour, import/export compatibility, and physical output where relevant. Record any intentional differences and obtain owner approval.
