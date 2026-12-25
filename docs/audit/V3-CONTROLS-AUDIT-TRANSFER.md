# V3 — 2026-12-25 Editor Controls Audit Transfer

- Source: OneMeet QR Code V3, commit `ee229ff0d9509e26a29d6d4eca3fe6d1cff72eec`
- Source documents inspected: `docs/design/improvements-2026-12-25.md`, `docs/design/controls-audit/00-controls-plan.md`, reports 01–08, and the 2026-12-25 handover.
- Status: transfer of findings and design intent only. No V3 source code was modified or copied.

## 1. Audit scale and method

The committed controls plan reports about 200 findings across eight focused audits:
- number/measurement inputs: 36 findings;
- split/fill/dock cells: 22;
- text/field controls;
- barcode/QR controls: 37;
- picture/shape/line/border: 25;
- arrange/stage: 47;
- label/page/generate: 18;
- contradictions and a proposed 24-rule control standard.

The number-input audit reports roughly 400 key cases across 40 boxes in a temporary test copy. It reports no JavaScript exceptions in those cases; the main issues are incorrect commit behaviour, UI values disagreeing with stored values, destructive per-keystroke geometry changes, excess undo steps and misleading messages. These are user-visible correctness defects, not necessarily application crashes.

The source audit reports are read-only analysis. Their test-copy findings are evidence for migration requirements, not proof that every proposed fix has already been implemented.

## 2. Root causes grouped by the V3 plan

The V3 controls plan groups the findings into 15 causes:

| Cause | OneMeet Next requirement |
|---|---|
| S1 — inconsistent number boxes | One consistent measurement/count input contract: commit on Enter/Tab/blur/arrow, Escape restores, empty/invalid restores prior value, shared parser and shared limits |
| S2 — label changes move content | Changing label size/shape/sheet must not silently move or resize unrelated items; show out-of-bounds findings |
| S3 — undo history is inconsistent | One undo step per committed edit; scope history per design; selection by stable item ID; opening/importing clears incompatible history |
| S4 — geometry calculated in several places | One canonical geometry/layout engine for item bounds, frames, status and print |
| S5 — checks disagree | One preflight/check engine shared by editor, Review and Print |
| S6 — split cells are inconsistent | One cell grid and one placement operation for insert/drop/paste/split/merge/layout |
| S7 — Data table scope is wrong | Selection and formatting apply to the chosen cell/form, not every cell or item in a form |
| S8 — arrange/stage interactions differ | One capability gate for move/resize/lock, one command model and consistent keyboard shortcuts |
| S9 — border/shape/line/picture models differ | One item model for outline, shape, line geometry and image aspect/crop |
| S10 — code controls disagree | QR/barcode options, units, quiet zones, rotation and multi-selection use shared rules |
| S11 — text controls disagree | Shared text measurement, font/size/fit/justify/line controls |
| S12 — Review/Print safety gaps | Print-time settings that change output trigger regenerate + recheck + clear explanation; quality findings are reported without blocking the user's print choice |
| S13 — hard-coded limits | Limits become configurable project options with defaults and explicit messages |
| S14 — properties panel instability | Stable panel groups; disabled controls explain why; panels are not rebuilt on every selection; content-based sizing |
| S15 — wording inconsistency | One noun and one verb per action; consistent labels and error language |

This table is a migration requirement summary, not a copy of the legacy fix implementation.

## 3. Latest control standard intent

The V3 controls audit proposes a single 24-rule standard based on Office/Excel/Word/PowerPoint, Windows Fluent/WinUI and professional label software, combined with the owner's latest decisions. Core principles include:
- one shared control part and one visual/interaction contract;
- measurement fields show the value actually retained;
- commit semantics are consistent and reversible;
- mixed selections preserve per-item values;
- selection does not unexpectedly move or alter other items;
- disabled controls remain visible with a reason;
- content and panels size to their actual needs rather than unexplained fixed values;
- keyboard and accessibility behaviour is part of correctness;
- print validation tells the user what is wrong but does not silently lock the output workflow.

Use the full source reports as reference when a matching capability is migrated. Do not wholesale-copy their code or assume every old rule remains valid.

## 4. Priority order for OneMeet Next

1. Domain model and geometry engine.
2. Shared input/measurement contract and validation.
3. Stable selection, item identity and undo/redo.
4. Cell layout and data-table scope.
5. Shared preflight engine.
6. QR/barcode and print-dot geometry.
7. Frozen print-set lifecycle and print-time regeneration.
8. Remaining text, shape, image, border, arrange and panel controls.
9. Accessibility, themes, visual regression and performance budgets.

The exact sequence may be adjusted when dependency analysis demonstrates a better order, but the foundational shared causes should be addressed before polishing individual controls.

## 5. Improvement proposals to carry forward

The V3 `improvements-2026-12-25.md` adds future engineering capabilities:
- rule-based preflight profiles and independently tested checks;
- a synthetic print corpus at representative DPI values with visual comparison;
- screen visual regression across themes and window sizes;
- secrets scanning on every commit and scheduled dependency auditing;
- flaky-test detection and explicit reporting;
- performance budgets for large label runs and PDF generation;
- accessibility automation;
- area ownership to prevent conflicting concurrent edits;
- incremental JSDoc type checking followed by TypeScript module migration.

These are candidate capabilities for OneMeet Next. Automated screenshot review, cloud collection of customer reports, nightly repository backups to external destinations, and automatic Kit PR creation require privacy, infrastructure, permission and cost reviews before activation.

## 6. Source-state and safety notes

The source handover records an uncommitted working-tree patch for a Data-table “Country” control issue and says one focused test remained failing at the time of handover. That patch is not treated as an approved source baseline and must not be copied. The committed audit report is the evidence source; the current V3 working tree may have changed since the pinned commit.

The source plan recommends moving QR Code 3 to Kit 3 before shared Kit fixes. OneMeet Next is a separate migration target and must not mutate V3 or Kit repositories. Shared behaviour should be rebuilt or adopted through an explicitly pinned and reviewed Kit dependency.
