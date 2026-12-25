# ADR-0007: Testing and CI Baseline

- **Status:** Accepted for the first foundation
- **Date:** 2026-12-25

## Context

V3 and OneMeet Kit already use focused Node-based tests and browser-driven tests. Current OneMeet Kit 3.1.1 declares Node's built-in test runner, Playwright and axe-core for browser/accessibility testing. The project needs repeatable checks without running the entire suite after every small change.

## Decision

1. Use Node's built-in `node:test` runner for pure domain, application and contract tests.
2. Use Playwright for renderer end-to-end and visual regression tests when the UI foundation exists.
3. Use axe-core through Playwright for automated accessibility checks, supplemented by keyboard and screen-reader manual checks.
4. Keep test commands explicit: focused tests first; full suite only at the agreed promotion/release gate or when explicitly authorised.
5. Separate test layers: unit, adapter integration, IPC/security, E2E, visual regression, performance, and physical printer acceptance.
6. Test fixtures use synthetic data. Never put customer projects or production labels in test fixtures.
7. CI runs on pull requests and protected branches with least-privilege permissions. Third-party actions are pinned to reviewed immutable SHAs.
8. A test that cannot run is BLOCKED/NOT RUN, never silently counted as passing.

## Consequences

The test approach reuses proven OneMeet conventions and keeps fast domain feedback separate from slower browser, visual and physical checks. CI workflows will be added with the first runnable application foundation, not as an empty placeholder now.
