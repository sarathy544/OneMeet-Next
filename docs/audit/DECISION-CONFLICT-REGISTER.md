# V3 — Decision Conflict Register

- Source baseline: `ee229ff0d9509e26a29d6d4eca3fe6d1cff72eec`
- Purpose: prevent older standards from silently overriding newer owner decisions.
- Status: initial conflict resolution from the inspected V3 instructions and design standards.

## C-001 — Print checks, approval and stale runs

**Older design standard:** `docs/design/job_flow_standard.md` (2026-12-13) says an approved run that becomes out of date blocks Print and offers “Make again”.

**Newer owner instruction:** `CLAUDE.md`, Owner Core dated 2026-12-23, explicitly replaces the earlier Apply/Ignore rule and says:
- the app checks and tells; it never locks;
- every problem is shown in plain words;
- no problem blocks Print, Save as PDF or Reprint;
- the exact labels drawn and checked are retained as the print set;
- if settings changed, Print makes the labels again first and says so.

**Resolution for OneMeet Next:** the 2026-12-23 owner instruction is the newer and explicitly overriding source. Do not implement the older stale-run print-block rule as written. Model the distinction between:
1. a quality/validation finding (report it, do not block the user's print choice);
2. inability to create or safely submit an output (a genuine operational failure);
3. a changed configuration requiring regeneration before submission so the checked output matches the printed output.

The final state machine and wording must be captured in a new accepted ADR and tested before implementation.

## C-002 — Framework choice versus Kit compatibility

**Earlier proposal:** ADR-0002 in OneMeet Next proposed React + TypeScript.

**Source evidence:** V3 renderer and current Kit are predominantly JavaScript-based with an existing Kit component architecture; some Kit source is TypeScript and emitted ESM. React is not established as the current OneMeet UI foundation.

**Resolution for OneMeet Next:** ADR-0003 reopens the choice. React is not accepted until a representative editor/grid spike proves its value and records the cost of Kit reuse or replacement. Keep domain/application boundaries framework-independent.

## C-003 — Embedded Kit version versus current Kit

**Source evidence:** V3 embeds desktop Kit 0.14.0; current Kit master declares desktop Kit 0.19.0.

**Resolution for OneMeet Next:** do not silently copy or upgrade either snapshot. Produce a compatibility matrix for the changed modules and take only an explicitly selected, tested version.

## C-004 — Web Kit version claim versus pinned manifest\n\n**Controls plan/handover:** says QR Code 3 is still on Web Kit 2.32.1 and recommends moving it to Kit 3.\n\n**Pinned V3 repository evidence:** `Custom Label/kit/VERSION` says 3.1.1. The V3 embedded `Custom Label/kit/MANIFEST.json` and current Kit `web/MANIFEST.json` both declare 3.1.1 and match all 677 file paths and hashes.\n\n**Resolution for OneMeet Next:** treat the pinned repository manifest as the baseline. The old 2.32.1 statement is stale or describes an earlier working state. Do not repeat a Web Kit 3 migration. Desktop Kit remains a separate 0.14.0 → 0.19.0 compatibility question.\n\n## 2. Conflict precedence

For product behaviour, use this order:
1. latest explicit owner decision that says it replaces/supersedes earlier rules;
2. latest accepted product standard/ADR;
3. current implementation and tests as evidence of actual behaviour;
4. older design docs and historical notes.

If two sources remain equal in authority/date or the newer rule is ambiguous, record the conflict and stop that implementation path for owner decision. Do not invent a compromise.
