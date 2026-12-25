# V3 — Domain and Lifecycle Map

- Source baseline: `ee229ff0d9509e26a29d6d4eca3fe6d1cff72eec`
- Status: initial model from selected pure-core and workflow files; target workflow follows the latest owner decisions.

## 1. Main concepts observed in V3

| Legacy/source concept | Meaning |
|---|---|
| List / Table | Data source with columns and rows; identifies the job context |
| Label Design | Design content, objects, fields, dimensions and layout associated with a table |
| Job | Per-table configuration: selected labels, generator settings, print profiles and printer-specific adjustments |
| Proof | Legacy intermediate record used by the older workflow; not a target user-facing step |
| Snapshot | Frozen source/rendering data captured before output |
| Print Set | Generated labels derived from a snapshot and run settings |
| Print Job | Persistent request to send frozen output to a printer |
| Printer Profile | Printer identity, DPI, offsets and print layout settings |
| Backup | Versioned export of stored key/value data, excluding the device-specific licence |

## 2. Legacy lifecycle observed

The selected source implementation contains a legacy path:
1. A list/table and a label design are created or opened.
2. The job selects the table, labels, row scope and run settings.
3. Proof creation captures a snapshot from the design and selected rows.
4. The proof is completed by rendering its sheet from the frozen snapshot.
5. Validation checks the snapshot, including label findings and printer DPI conditions.
6. The legacy workflow approves a proof and generates a print set.
7. A print job references that print set and submits the frozen output.
8. Reprint uses the stored historical print set rather than mutable current design state.

Relevant inspected files:
- `workflow-core.js`
- `proof-maker.js`
- `proof-gate.js`
- `generator-core.js`
- `print-core.js`
- `print-jobs.js`
- `job.js`
- `label-check.js`

This section records source implementation only. The legacy approval state is not a OneMeet Next requirement.

## 3. OneMeet Next target lifecycle — no Approve / Ignore

The latest owner instruction in V3 `CLAUDE.md` (2026-12-23), reinforced by the controls audit (2026-12-25), says the app checks and tells; it does not lock the user's print choice. No Approve or Ignore step is part of the target workflow.

Target path:
1. A list/table and label design are created or opened.
2. The job selects the table, labels, row scope and run settings.
3. Generate expands the run and captures a frozen output snapshot.
4. A shared preflight engine checks the exact generated output and reports findings.
5. The generated output is kept with its source/configuration fingerprint.
6. Print submits that exact output. If printer DPI or another output-affecting setting changed, regenerate and recheck first, then tell the user.
7. Reprint uses the historical frozen output rather than today's mutable design state.

## 4. Target invariants

- A generated run is complete only when its frozen output snapshot is complete.
- A print set/output is separate from mutable job configuration and carries its own integrity fingerprint.
- A print job must be traceable to the exact frozen output and source configuration.
- Quality findings are visible but do not lock Print, Save PDF or Reprint.
- A true inability to render or safely submit is reported as an operational failure.
- Reprint uses the exact historical frozen output, subject to printer compatibility.
- Printer DPI and physical layout are checked against the actual output.
- Cancellation or incomplete rendering must never be represented as successful completion.
- A checksum/fingerprint used for staleness or accidental-change detection is not a cryptographic signature or trust proof.
- The system distinguishes quality findings from inability to render or submit output.

## 5. Persistence and backup observations

The V3 store is IndexedDB key/value persistence. The product's job module documents per-table records for label run settings, print profiles, printer offsets/DPI, drafts and ignored findings. Print jobs are stored separately under `print-job:<id>`.

The backup module documents format 3 with product/version metadata, counts and SHA-256 over data. It reads formats 2 and 3, refuses unsupported formats, excludes the local licence, stages inspection before applying, and attempts rollback if applying data fails. These are compatibility requirements, not permission to copy the implementation without review.

## 6. Target context candidates

| V3 concept | OneMeet Next candidate context |
|---|---|
| List/Table and import mapping | Data Sources |
| Label Design and geometry | Label Design |
| QR/barcode encoding and render | Codes |
| Findings and validation | Preflight |
| Job/run/frozen output | Job Orchestration |
| Printer profiles and print jobs | Printing |
| IndexedDB/project file/backup | Project & Persistence |
| Licence/trial/hardware identity | Licensing |
| logs and support archive | Diagnostics |

These are candidates. Keep contexts cohesive and avoid creating packages solely to mirror this table.
