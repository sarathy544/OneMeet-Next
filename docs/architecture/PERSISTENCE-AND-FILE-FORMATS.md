# OneMeet Next — Persistence and File Formats

## 1. Current evidence

The pinned V3 product stores its local-first project data in IndexedDB:
- database `custom-label`;
- object store `kv`;
- key/value records loaded on startup;
- atomic batch writes;
- durable write failures are surfaced rather than silently shown as saved.

V3 also has versioned JSON envelopes for label designs, lists and jobs, plus a checksummed backup format. Imported job files create a new pending workflow in the legacy implementation; the OneMeet Next target workflow is defined in the Domain Model and must not restore obsolete Approve/Ignore steps.

## 2. OneMeet Next target requirements

- Persistence is behind repository ports; UI screens do not call IndexedDB directly.
- Domain entities are not database row shapes.
- Every write has a clear success/failure result.
- Related writes use a transaction or staged atomic commit.
- Migrations are explicit, ordered and tested from every supported prior version.
- Unknown fields are preserved where safe for forward compatibility.
- Import is staged: identify → size-check → parse → validate → preview → user confirms → atomic commit.
- Backup is independent from normal export and has integrity metadata.
- Restore is inspected before touching current data; failed restore rolls back.
- Licence/device-bound secrets are not included in portable backups.
- Project file formats carry product, format version, schema version and creation metadata.

## 3. Implemented first persistence adapter

`adapters/persistence/indexeddb/design-repository.mjs` implements the initial design repository:
- database: `onemeet-next`;
- database version: 1;
- object store: `designs`, keyed by stable design ID;
- repository port methods: `findById` and `save`;
- design records are validated on both save and read;
- add-only writes prevent stale application lookups from overwriting an existing ID;
- unsupported schema/item data is rejected instead of silently discarded;
- storage failures are mapped to stable, non-sensitive error codes.

The first renderer workflow now creates and lists this empty design skeleton, and the Windows smoke test confirms it remains available after a renderer reload. The adapter does not yet persist label items, tables, projects, print jobs or backup data. Those require later schema versions and migration tests.

## 4. Import/export contracts

Maintain separate formats for:
- design-only export;
- table/list export;
- job package (source inputs and generation settings);
- full project backup.

A job package is not a trusted generated output. On import, validate its source data and generate a new output in OneMeet Next. Historical print output, when included in a backup, must be clearly identified and integrity-checked.

Use canonical serialisation for fingerprints. A non-cryptographic fingerprint may detect change but must never be treated as proof of authenticity.

## 5. Backup and restore

Proposed backup envelope:
- product identifier;
- backup format version;
- application version;
- schema version;
- created timestamp;
- counts and payload size;
- cryptographic digest of the payload;
- payload.

Before restore:
- enforce file and decompressed-size limits;
- parse safely and validate product/version/schema;
- verify digest;
- inspect all keys/entities/references;
- check newer/unsupported formats;
- create a restore point of current data;
- apply transactionally or stage-and-swap;
- verify post-restore counts and references;
- roll back if any step fails.

Do not claim restore success until post-restore verification passes.

## 6. Migration from V3

- Read V3 export/backup formats as explicit legacy input versions.
- Convert legacy design schema versions through deterministic migrations.
- Preserve unknown design fields when safe.
- Convert V3 table/list/job data into target domain records.
- Rebuild generated runs using the target engine where necessary; do not trust legacy hashes as cryptographic signatures.
- Never copy V3 IndexedDB directly into the new database without a tested extraction and migration process.
- Keep a source backup untouched until the migrated project has been reopened and verified.
