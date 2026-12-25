# V3 — Domain and Lifecycle Map

- Source baseline: `ee229ff0d9509e26a29d6d4eca3fe6d1cff72eec`
- Status: initial model from selected pure-core and workflow files; validate against all call sites before implementation.

## 1. Main domain concepts

| Concept | Meaning in the inspected product |
|---|---|
| List / Table | Data source with columns and rows; identifies the job context |
| Label Design | Design content, objects, fields, dimensions and layout associated with a table |
| Job | Per-table configuration: selected labels, generator settings, print profiles and printer-specific adjustments |
| Proof | A pending/approved record derived from a design and selected list rows |
| Snapshot | Frozen source/rendering data captured for a proof |
| Print Set | Generated labels derived from a particular approved proof and run settings; distinct from the proof |
| Print Job | Persistent request to send a frozen print set to a printer |
| Printer Profile | Printer identity, DPI, offsets and print layout settings |
| Backup | Versioned export of stored key/value data, excluding the device-specific licence |

## 2. Observed lifecycle

The selected source code describes this broad path:

1. A list/table and a label design are created or opened.
2. The job selects the table, labels, row scope and run settings.
3. Proof creation captures a snapshot from the design and selected rows.
4. The proof is completed by rendering its sheet from the frozen snapshot.
5. Validation checks the full snapshot, including label errors/warnings and printer DPI conditions.
6. The approved proof is the source for a generated print set; the print set has its own identity/fingerprint and records which proof/settings it came from.
7. A print job references the print set and submits that frozen output to the printer adapter.
8. Reprint uses the stored historical print set rather than silently regenerating from current mutable design state.

Relevant inspected files:
- `workflow-core.js`
- `proof-maker.js`
- `proof-gate.js`
- `generator-core.js`
- `print-core.js`
- `print-jobs.js`
- `job.js`
- `label-check.js`

## 3. Invariants to carry into OneMeet Next

- A proof is derived from explicit design/list/row inputs.
- A pending proof is not an approved proof.
- The proof snapshot must be complete before output generation.
- A print set is separate from the proof and carries its own integrity fingerprint.
- A print job must be traceable to the exact print set and source proof/settings.
- A reprint should use the historical frozen output, not today's mutable design.
- Printer DPI and physical layout are checked against the actual output.
- Cancellation or incomplete rendering must never be represented as successful completion.
- A checksum/fingerprint used for staleness or accidental-change detection is not a cryptographic signature or trust proof.
- The system must distinguish quality findings from inability to render or submit output.

## 4. Important policy mismatch

The inspected `print-jobs.js` and `print-core.js` contain proof/status/hash checks that can refuse a job when its source proof is no longer current. However, the later owner instruction in V3 `CLAUDE.md` dated 2026-12-23 says checks report problems but do not lock Print, Save PDF or Reprint; if settings changed, Print regenerates first and tells the user.

For OneMeet Next, the newer owner instruction takes precedence. Do not copy the older gate behaviour unchanged. Before implementation, specify the new state transitions and tests for:
- warning/error findings that must not block user choice;
- inability to render or safely submit;
- changed settings that require regeneration;
- historical reprint from the exact frozen set;
- ambiguous OS print outcomes.

See `DECISION-CONFLICT-REGISTER.md`.

## 5. Persistence and backup observations

The V3 store is IndexedDB key/value persistence. The product's job module documents per-table records for label run settings, print profiles, printer offsets/DPI, drafts and ignored findings. Print jobs are stored separately under `print-job:<id>`.

The backup module documents format 3 with product/version metadata, counts and SHA-256 over data. It reads formats 2 and 3, refuses unsupported formats, excludes the local licence, stages inspection before applying, and attempts rollback if applying data fails. These are important compatibility requirements, not permission to copy the implementation without review.

## 6. Target context candidates

| V3 concept | OneMeet Next candidate context |
|---|---|
| List/Table and import mapping | Data Sources |
| Label Design and geometry | Label Design |
| QR/barcode encoding and render | Codes |
| Proof and validation | Proof & Validation |
| Job/run/print set | Job Orchestration |
| Printer profiles and print jobs | Printing |
| IndexedDB/project file/backup | Project & Persistence |
| Licence/trial/hardware identity | Licensing |
| logs and support archive | Diagnostics |

These are candidates. Keep contexts cohesive and avoid creating packages solely to mirror this table.
