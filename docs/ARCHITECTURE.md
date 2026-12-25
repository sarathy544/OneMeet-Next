# Target Architecture

**Status:** accepted logical architecture with the first executable Electron/domain foundation implemented. See ADR-0005 through ADR-0008; product feature migration remains pending.

## 1. High-level shape

```text
Browser-native Renderer (untrusted UI; Kit 3 components)
          |
   Narrow typed preload API
          |
Electron Main (privileged boundary)
          |
Application use cases / orchestration
          |
Domain policies and model
          |
Ports (interfaces) <---- Infrastructure adapters
                         |-- persistence
                         |-- filesystem
                         |-- import/export
                         |-- printing
                         |-- platform services
```

The diagram is logical: application/domain code should not be placed inside the Electron main process merely because it is convenient. The main process is a security and platform boundary, not the home for all business logic.

## 2. Proposed repository shape

This structure is being introduced incrementally. The first implemented paths are `apps/desktop/src`, `packages/domain/src`, `packages/application/src`, and `tests/`.

```text
apps/
  desktop/
    electron/
      main/
      preload/
    renderer/
packages/
  domain/
  application/
  contracts/
  validation/
  design-tokens/
  ui/
  test-support/
adapters/
  persistence/
  filesystem/
  document-import/
  printing/
  platform/
tests/
  integration/
  e2e/
  security/
  fixtures/
docs/
  decisions/
  domain/
  migration/
tooling/
```

## 3. Electron security boundary

- Renderer: no Node integration and no unrestricted Electron APIs.
- Main: owns filesystem, native dialogs, printer access, updates, and other privileged capabilities.
- Preload: exposes the smallest allow-listed API needed by the UI.
- IPC: validate sender/frame, origin where applicable, channel, payload schema, size, and permission on every privileged request.
- Apply a restrictive Content Security Policy; do not use remote executable code or unsafe evaluation.
- Deny permissions by default unless a specific, reviewed feature needs them.
- Block or explicitly mediate untrusted navigation and new-window requests.
- File paths must be resolved and checked against approved roots; do not trust renderer-supplied paths.

## 4. Application and domain

Use cases should describe user goals such as creating a label project, importing a data source, generating a QR code, validating a proof, and submitting a print job. They should depend on interfaces, not concrete database or Electron APIs.

Domain objects should enforce invariants such as valid dimensions, supported symbology settings, object bounds, and valid data mappings. Keep pure calculations deterministic and independently testable.

## 5. State management

Separate:
- durable project/domain state;
- transient editor interaction state (selection, hover, zoom, active tool);
- server/platform query state;
- form and validation state.

Choose a state library only after a spike using representative editor interactions, undo/redo, large data sets, and testability. Do not let UI state become the canonical persisted model.

## 6. Persistence and file formats

IndexedDB is the accepted initial local persistence adapter, behind repository ports (ADR-0006). The adapter is not implemented yet. Evaluate transaction needs, migration complexity, file portability, concurrency, recovery, and test support before defining object stores.

Persisted project and interchange formats must be versioned. Imports must validate structure, size, media type, references, and compatibility before changing existing data. Use transactional or staged import so a failed import does not leave partial state. Provide backup and restore tests.

## 7. Rendering and geometry

Define canonical document units and centralise conversion to screen pixels and printer dots. Keep layout calculations separate from canvas rendering. Use deterministic geometry and explicit font/asset resolution. Test rounding, scaling, rotation, clipping, margins, and high-DPI behaviour.

## 8. QR and barcode

Treat encoding, symbology constraints, rendering, and verification as separate responsibilities. Validate payload length and supported options. Preserve quiet zones and minimum module sizes. Test generated output with independent decoders and physical scan checks where relevant. Do not assume a visually correct preview guarantees a reliable printed scan.

## 9. Printing adapter

The application submits a domain-level print job to a port. The adapter maps it to operating-system/printer capabilities. Capture printer identity, media, DPI, orientation, scaling, and job diagnostics. Distinguish submitted from physically completed; represent uncertain outcomes explicitly.

## 10. Import pipeline

Use staged steps: detect type → enforce size/limits → parse in an isolated/worker context where appropriate → validate schema and references → preview mapping → user confirms → commit atomically. Protect against path traversal, archive bombs, malformed files, malicious SVG/HTML, formulas, macros, and external references.

## 11. Observability

Use structured, privacy-conscious logs with correlation IDs for imports and print jobs. Redact payloads and personal data. Make diagnostics actionable without recording sensitive label content by default.

## 12. Detailed architecture contracts

- [Domain Model](architecture/DOMAIN-MODEL.md)
- [Persistence and File Formats](architecture/PERSISTENCE-AND-FILE-FORMATS.md)
- [Printing and Preflight](architecture/PRINTING-AND-PREFLIGHT.md)
- [Electron IPC Contract](architecture/ELECTRON-IPC-CONTRACT.md)
- [Editor Interaction Contract](architecture/EDITOR-INTERACTION-CONTRACT.md)
- [Electron Shell Threat Model](architecture/ELECTRON-SHELL-THREAT-MODEL.md)

## 13. Decisions still required

Accepted initial decisions are recorded in ADR-0005 through ADR-0008: Electron 44.7.0, browser-native renderer, OneMeet Kit 3.1.1 direction, npm with a committed lockfile, strict TypeScript checking, IndexedDB as the first persistence adapter, and Node's built-in test runner. Still to validate/select: Vite integration, workspace layout, renderer state library, runtime schema-validation library, Playwright timing, logging implementation, Windows packaging, and update mechanism. Do not implement licensing or auto-update trust changes without a separate threat model and owner decision.
