# OneMeet Next — Domain Model

- Status: target model for the first product migration; refine with source-level feature evidence.
- Source: V3 pinned baseline plus the latest owner decisions dated 2026-12-23 and 2026-12-25.

## 1. Bounded contexts

| Context | Owns | Does not own |
|---|---|---|
| Project | project identity, preferences, theme, workspace configuration | label geometry or printer calls |
| Data Sources | tables/lists, columns, rows, field mapping, import validation | label rendering |
| Label Design | label dimensions, items, cells, layers, text, images, shapes, code placement | persisted table data |
| Codes | QR/barcode encoding, symbology constraints, module geometry | editor selection state |
| Preflight | rule definitions, profiles, findings, severity and remediation guidance | deciding whether a customer may print |
| Job Orchestration | current table/job, row scope, generation settings, immutable generated run | operating-system print API |
| Printing | printer profiles, output layout, print jobs, status and diagnostics | mutable label design |
| Project Persistence | repository adapters, schema migrations, import/export, backup/restore | domain business policy |
| Licensing | device-bound licence/trial and signing verification | general project data |
| Diagnostics | structured logs, support bundle and privacy redaction | customer content by default |

Keep these as logical contexts first. Split packages only when ownership and dependency boundaries are clear.

## 2. Core aggregates

### Label Design
- stable design ID and name;
- label width/height in millimetres;
- item collection with stable item IDs;
- text/image/shape/line/code item-specific properties;
- cell and layout structure;
- design schema version.

Invariants:
- dimensions and positions use canonical mm units;
- no hidden automatic movement of unrelated items when label dimensions or shape change;
- a selected cell/item change affects only its declared selection scope;
- a code's symbol geometry remains square where required;
- unknown forward-compatible fields are preserved during import where safe.

### Data Table
- stable table ID;
- ordered columns with stable keys and display names;
- rows with stable row IDs and typed cell values;
- field mapping metadata and import provenance.

Invariants:
- missing field mappings are explicit errors/findings, not silent fallbacks;
- cell-level edits remain cell-scoped;
- imported files are staged and validated before persistence;
- sorting/grouping/virtualisation do not mutate canonical row order unless an explicit operation does so.

### Job Configuration
- table ID;
- selected label design IDs;
- row selection/range;
- generator settings (range, serials, text, copies, etc.);
- print profile and per-printer settings.

Job configuration is editable and mutable. It is not the final output record.

### Generated Run
- immutable source fingerprint;
- selected table/design revisions;
- expanded label values;
- generated label snapshot;
- generation options and relevant printer-dependent rendering settings;
- preflight findings and preflight engine/profile version.

A generated run must be reproducible and traceable. If a setting that changes output changes, regenerate and recheck before printing; tell the user what changed.

### Print Job
- immutable generated output reference or embedded frozen payload;
- printer identity and effective DPI;
- paper/media, orientation, offsets and layout;
- submission attempts and timestamps;
- outcome: queued, submitted, completed, failed or unknown.

A print job is not proof that paper physically emerged. Unknown outcomes must be represented honestly and must not cause blind duplicate retries.

## 3. Target workflow — no Approve / Ignore step

The latest owner instruction says the app checks and tells; it does not lock the user's print choice. The V3 legacy Proof/Approve/Ignore terminology is not the target workflow.

Target sequence:
1. Data — create/open a table and import/map data.
2. Design — create/edit label designs for the current table.
3. Generate — expand the selected rows and run settings into a frozen generated run; run preflight and show all findings in plain language.
4. Print — print or save PDF from the exact frozen output. If printer DPI, bar width, gap, layout or another output-affecting setting changed, regenerate and recheck first, and say so.
5. History — allow reprint from the exact historical frozen output, subject to current printer compatibility and licence rules.

No separate Approve button and no Ignore action. Quality findings are visible but do not block Print/Save PDF/Reprint. A true operational inability to render or submit output is reported as a failure, not disguised as a quality gate.

## 4. Selection, geometry and undo

- Selection is ephemeral UI state; it is not the persisted design.
- A selected item has a stable ID, not only an array index.
- Mixed-value controls show mixed state and apply relative stepping per item when appropriate.
- Each committed user edit creates one undo step; typing is not persisted on every key.
- Undo history is scoped to a design/document. Switching designs is not an edit.
- Canonical geometry is calculated by one engine and consumed by editor, preflight, preview and print.
- Label-size changes never silently shrink or move unrelated items. Out-of-bounds items are shown and reported.

## 5. Preflight model

A rule is a separately identified module with:
- stable rule ID (for example `code.quiet-zone`, `text.cut`, `item.overlap`, `item.outside`, `line.thin`, `picture.low-dpi`, `field.empty`);
- severity and profile override;
- deterministic evaluator;
- plain-language message;
- actionable remediation;
- unit and integration tests.

Profiles may include General, GS1 Retail, Pharma and Shipping, but profile content must be based on verified standards and owner-approved product requirements. Preflight is shared by the editor, Generate and Print; screens must not maintain competing rule implementations.

## 6. Identity and versioning

Use stable opaque IDs for project, table, design, item, run and print job. Persist schema and engine versions where compatibility requires them. Fingerprints detect accidental changes/staleness; they are not cryptographic signatures. Cryptographic authenticity belongs to a separate signed trust mechanism.
