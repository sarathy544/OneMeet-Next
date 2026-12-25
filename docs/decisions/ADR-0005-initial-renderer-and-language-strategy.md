# ADR-0005: Initial Renderer and Language Strategy

- **Status:** Accepted for the initial foundation
- **Date:** 2026-12-25
- **Supersedes:** ADR-0002's React renderer proposal and ADR-0003's open renderer choice

## Context

The source audit established that OneMeet QR Code V3 embeds Web Kit 3.1.1, and its 677-file manifest matches the current OneMeet Kit Web 3.1.1 manifest exactly. The Kit already contains a substantial browser-native UI/component system, design tokens, accessibility rules, editor/grid behaviours and tests. The current Kit is the shared UI foundation across OneMeet projects. A React-first rewrite would make much of that UI non-reusable and would add migration cost before demonstrating a concrete benefit.

The latest V3 improvement plan dated 2026-12-25 recommends JSDoc `@ts-check` first, then TypeScript module by module, followed by ES modules and tree-shaking. The Kit itself already contains TypeScript source alongside JavaScript components.

## Decision

1. **Desktop runtime:** Electron remains the desktop runtime.
2. **Renderer:** use browser-standard HTML/CSS and ES modules, built around the current OneMeet Kit 3 component and token standards. Do not introduce React in the initial foundation.
3. **Domain and application:** new domain/application modules use strict TypeScript and remain independent of Electron and the renderer.
4. **Existing JavaScript integration:** use JSDoc and `// @ts-check` where practical; migrate modules to TypeScript incrementally when they are changed or rebuilt. Do not create a large one-shot conversion.
5. **Electron boundary:** main and preload expose a narrow, runtime-validated API. Existing Kit desktop shell capabilities are evaluated as a pinned adapter, not copied blindly.
6. **Design system:** use Kit 3 tokens and components as the shared source. Project-specific appearance is expressed through supported project tokens. Do not create parallel button, field, dialog, grid or theme systems.
7. **Package manager:** npm is the initial package-manager choice because the source projects and their scripts already use npm and provide npm lockfiles. The new repository must commit its generated lockfile before dependency-based CI is treated as reproducible.
8. **No premature dependency choices:** bundler, workspace tool, state library, persistence engine, runtime schema library and UI test runner remain separate decisions and must be selected through a small spike.

## Why not React now

React may be appropriate if a measured editor/grid prototype demonstrates better state correctness, accessibility, maintainability or testability than the existing Kit-native approach. That evidence does not yet exist. Adding React now would force a broad UI rewrite or a compatibility wrapper layer with unclear ownership.

## Validation required before the first product feature

- secure Electron main/preload/renderer smoke prototype;
- strict TypeScript domain package with pure unit tests;
- Kit 3 component/token consumption from the renderer;
- editor interaction spike covering selection, mixed properties, undo/redo and keyboard behaviour;
- data-grid spike covering sorting, grouping, large data, keyboard and accessibility;
- build/package prototype on Windows;
- dependency, licence and security review.

## Consequences

The first foundation aligns with OneMeet's existing assets and reduces duplicated UI systems. Domain/application logic remains strongly typed and framework-independent. React can be reconsidered only with measured evidence and a new ADR.
