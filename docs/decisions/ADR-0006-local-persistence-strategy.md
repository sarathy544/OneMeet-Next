# ADR-0006: Local Persistence Strategy

- **Status:** Accepted for the first desktop foundation
- **Date:** 2026-12-25

## Context

The V3 product is offline-first and stores local project state in IndexedDB under Electron's persistent application origin. The data is accessed through a store abstraction, and the product already has JSON design/list/job interchange and checksummed backup formats. There is no source evidence that the first OneMeet Next desktop milestone requires a multi-user server database or cross-device concurrent writes.

## Decision

1. Use IndexedDB as the initial local persistence adapter for the desktop renderer.
2. Keep it behind repository ports and application use cases. UI components never call IndexedDB directly.
3. Use a new OneMeet Next database name and schema; never open or mutate the V3 `custom-label` database as the new app's live store.
4. Use versioned object stores and explicit migrations. The exact object-store layout is decided after the persisted entity inventory and prototype.
5. Use transactions or staged writes for multi-entity operations. Surface quota, transaction and corruption failures.
6. Keep import/export and backup formats independent of IndexedDB's internal schema.
7. Preserve an adapter boundary so SQLite or another store can be evaluated later without rewriting domain/application code.

## Why IndexedDB first

- It is already proven in the V3 Electron/browser environment.
- It supports offline local persistence without routing every data operation through privileged IPC.
- It reduces initial migration and platform complexity.
- It is appropriate for the first single-user desktop product unless measured data/query requirements show otherwise.

## Reconsider when

Evaluate SQLite or another persistence engine if the completed inventory/prototype demonstrates requirements that IndexedDB cannot meet reliably, such as complex transactional queries, cross-process access, large-scale indexing, concurrency, or server-side reuse. Any replacement requires an ADR and tested migration path.

## Consequences

The first persistence adapter remains local-first and renderer-native. The domain/application layers remain storage-agnostic. V3 data is imported through explicit versioned migration, not by sharing the old database.
