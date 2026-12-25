# ADR-0002: Proposed Technology Direction

- **Status:** Proposed — owner approval and validation spikes required
- **Date:** 2026-12-25

## Context

The existing QR Code V3 product is an Electron application using JavaScript, HTML, CSS, and Node.js. OneMeet Next needs a maintainable foundation that supports complex editor UI, desktop integration, offline workflows, and future product-family migration.

## Proposal

Adopt the following direction for new implementation:
- Electron for desktop runtime and operating-system integration;
- React for renderer UI;
- strict TypeScript for new application code;
- framework-independent TypeScript domain and application packages;
- modular monolith with explicit bounded-context boundaries;
- typed, runtime-validated contracts across IPC and persistence boundaries.

## Not selected yet

This ADR does not choose:
- package manager or workspace tool;
- bundler and Electron build framework;
- UI component library;
- state management library;
- database or persistence format;
- runtime schema-validation library;
- test runner and E2E framework;
- logging/telemetry provider;
- installer, signing, or auto-update solution.

## Required validation spikes

Before finalising the toolchain, run small, isolated spikes for:
1. secure Electron main/preload/renderer shell with restrictive CSP;
2. React + strict TypeScript build and developer workflow;
3. pure domain package tests without Electron or browser globals;
4. typed IPC with runtime validation and sender checks;
5. persistence prototype using representative synthetic V3 data and migration requirements;
6. Windows packaging and installer smoke test;
7. CI pipeline with least-privilege permissions and reproducible lockfile.

## Alternatives considered

- **Continue vanilla JavaScript/global-script architecture:** lower initial migration cost but does not address the desired stronger type and module boundaries.
- **Move immediately to microservices:** adds deployment and operational complexity without a demonstrated need.
- **Choose a database or state library before discovery:** risks locking the product into a poor fit before data and interaction requirements are understood.

## Consequences

The proposal creates a clear direction while deliberately avoiding premature selection of supporting tools. Owner approval is required before the technology direction becomes binding.
