# ADR-0009: First Label Design Vertical Slice

- **Status:** Accepted and implemented
- **Date:** 2026-12-25

## Context

After the secure Electron shell and domain/persistence foundations passed CI, the first useful product slice should prove a complete path from renderer input to domain validation, application use case, repository port, IndexedDB transaction and persistent UI read-back.

## Decision

The first vertical slice supports creating and listing an empty label design:
1. Renderer collects design name, width and height.
2. Domain validates the stable ID, name and physical dimensions.
3. Measurement values are canonicalised to millimetres.
4. Application use case checks the repository for an existing ID.
5. IndexedDB repository performs an add-only write so a race cannot overwrite an existing design.
6. The renderer refreshes the design list using the repository port.
7. Reloading the renderer must show the saved design again.

## Security and data rules

- Renderer does not access IndexedDB directly.
- Main/preload IPC is not used for data persistence; IndexedDB remains in the renderer's local origin.
- The custom protocol serves only renderer assets and three explicit module roots: domain, application and IndexedDB persistence.
- Every served file is checked using URL decoding, lexical path containment and canonical realpath containment.
- UI output uses `textContent`, not HTML injection.
- Invalid input and persistence failures produce safe plain-language messages.
- A duplicate ID is rejected; no existing design is overwritten.

## Explicit non-goals

- label items, layers, text, image, shape, QR/barcode placement;
- editing or deleting existing designs;
- projects, tables, data import, print profiles or print jobs;
- V3 data migration or backup/restore;
- Kit 3 visual component integration;
- production installer or release.

## Verification

GitHub Actions run `51769579199` on commit `8d537428b6c4a1eb52fa87fb3556c7648f51fc75` passed:
- `npm audit --audit-level=high` (0 vulnerabilities);
- strict TypeScript/JSDoc typecheck;
- 44 Node tests;
- Windows Electron 44.13.3 runtime smoke;
- create a design through the UI, list it from IndexedDB, reload the renderer and confirm the design persists.

## Consequences

The project now has its first end-to-end working feature slice, not just a shell. The persistence schema is deliberately narrow and version 1; adding item records requires an explicit schema/domain change and migration tests.
