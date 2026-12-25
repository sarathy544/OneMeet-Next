# ADR-0008: First Executable Foundation Slice

- **Status:** Accepted for implementation
- **Date:** 2026-12-25

## Context

The repository previously contained governance and audit documentation but no runnable application code. The next safe step is a minimal, independently testable foundation that proves the selected architecture without importing private V3/Kit source or making customer-impacting product decisions.

## Decision

Implement the first slice with:
- an Electron main process and a minimal browser-native renderer;
- a custom secure `app://bundle` asset origin;
- context isolation, sandbox, no Node integration, strict CSP, deny-by-default permissions, blocked external navigation/redirects/popups and webviews;
- a narrow preload API with one version query and exact sender/main-frame/origin validation;
- pure domain functions for measurement parsing, label-design creation and mm-to-printer-dot conversion;
- one application use case that depends on a repository port rather than a database;
- JSDoc-typed `.mjs` domain/application modules checked with TypeScript `strict` and `checkJs` as a temporary directly executable bootstrap; new substantial modules should use `.ts`;
- Node's built-in test runner for domain, application, asset-path and static Electron security regression tests.

## Explicit non-goals

This slice does not implement:
- importing or copying private OneMeet Kit source;
- full label editor, grid, QR/barcode engine or printer integration;
- persistence adapter, database schema or migration from V3;
- licensing, device identity, updater or signing;
- external network access or cloud services;
- a production installer or release.

## Security and validation

Asset paths are URL-decoded and checked for traversal, then canonical real paths are checked against the renderer root to prevent symlink escapes. Renderer permissions are denied by default. The preload exposes no generic IPC transport.

The Linux CI gate runs `npm ci --ignore-scripts`, strict JSDoc typecheck and Node tests. The Windows CI job installs Electron normally and launches the real Electron runtime headlessly; it verifies renderer load, preload bridge and `app:get-version` IPC. Manual interactive GUI review and packaged installer testing remain separate gates.

## Consequences

The architecture now has an executable direction and testable domain primitives. The shell remains deliberately small. Each new capability must be introduced through a narrow contract and focused tests.
