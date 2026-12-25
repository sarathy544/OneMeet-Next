# ADR-0001: Source Baselines and Migration Ownership

- **Status:** Accepted as project policy
- **Date:** 2026-12-25

## Context

OneMeet Next will consolidate and modernise capabilities from multiple existing OneMeet repositories. Source mutation or untracked copying would make provenance, regression analysis, and ownership unclear.

## Decision

1. OneMeet QR Code V3 is the primary product-behaviour baseline, initially pinned to commit `ee229ff0d9509e26a29d6d4eca3fe6d1cff72eec`.
2. OneMeet Kit is the current standards/reuse reference; record its exact commit before each reuse.
3. OneMeet Kit Old is historical reference only.
4. All source repositories are read-only during this migration.
5. All new implementation, documentation, tests, and migration records belong in OneMeet Next.
6. Do not wholesale-copy legacy implementation. Inventory and classify capabilities using the migration strategy.

## Consequences

- Every migrated feature can be traced to a known source baseline.
- Source repositories remain stable for comparison.
- Reuse requires explicit compatibility and licence review.
- Baseline SHAs must be refreshed in records when a later source revision is intentionally selected.
