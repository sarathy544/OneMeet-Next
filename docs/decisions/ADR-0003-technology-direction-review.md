# ADR-0003: Re-evaluate UI and Language Choice Against OneMeet Sources

- **Status:** Proposed — required before application scaffold
- **Date:** 2026-12-25
- **Supersedes:** none; qualifies ADR-0002

## Context

ADR-0002 proposed Electron + React + strict TypeScript as a direction before the source repositories had been inspected in sufficient depth.

The source audit now shows:
- OneMeet QR Code V3 is an Electron + JavaScript/HTML/CSS + Node product.
- The current OneMeet Kit is also predominantly JavaScript for its desktop and web components, with documented reusable parts, version manifests, tests, and project-generation tooling.
- V3 has a substantial existing component/design system, product-specific workflows, golden outputs, and broad test assets.
- Replacing the renderer with React would make many current Kit and V3 UI parts non-reusable without an adaptation or rewrite layer.

## Decision proposal

1. Keep Electron as the desktop runtime direction.
2. Do **not** lock React as the renderer until a representative editor/data-grid spike proves that it materially improves maintainability and interaction complexity enough to justify the migration cost.
3. Compare two explicit options:
   - **Option A:** continue the Kit-compatible JavaScript module/component approach, strengthen module boundaries and JSDoc/runtime contracts where needed;
   - **Option B:** adopt React + strict TypeScript for renderer and application code, with an explicit strategy for consuming or replacing the existing Kit UI.
4. Keep the domain model and application use cases independent of Electron and renderer technology in either option.
5. TypeScript remains a candidate for new domain/application contracts, but the cost of a mixed JS/TS system and interoperability must be measured.
6. No package manager, bundler, state library, database, validation library, UI kit, or test runner is selected by this ADR.

## Required spike evidence

Build throwaway prototypes outside the product implementation path, then compare:
- one representative label editor interaction (selection, property editing, undo/redo, zoom);
- one large data-grid interaction (sorting/grouping/virtualisation and keyboard/accessibility);
- reuse or integration of existing Kit tokens/components;
- typed domain/application contract and runtime validation;
- Electron main/preload IPC with sender and payload checks;
- testability, bundle/build complexity, startup performance, and developer workflow.

The spike report must include measured findings, limitations, migration cost, and a recommendation. Do not treat a visually similar mockup as proof of architecture quality.

## Consequences

This prevents a premature framework rewrite and keeps the project aligned with its existing OneMeet assets. The application scaffold remains blocked until the owner accepts the final technology ADR.
