# OneMeet Next — Editor Interaction Contract

- Source: V3 controls audit and current OneMeet Kit Web 3.1.1.
- Status: initial target contract; use it as the acceptance baseline for new editor controls.

## 1. One control contract

A control that represents the same kind of value must behave the same in the editor, data table, generator, print settings and dialogs. Do not create local lookalike controls with different parsing, commit or undo behaviour.

## 2. Measurement and number inputs

- Use one shared number/measurement control.
- Typing is an edit buffer/preview; it must not write the domain model on every key.
- Commit on Enter, Tab, leaving the control, arrow stepping or an explicit step press.
- Escape restores the value present when editing began.
- Empty or invalid input restores the prior value and creates no write or undo step unless the field explicitly supports empty.
- Accept both decimal point and comma.
- Parse supported units explicitly (mm, cm, in, pt, %) and convert to the field's canonical unit.
- After commit, display the value actually retained, not the unvalidated typed value.
- Limits are defined once and shared by the control and domain setter; when a limit is reached, say so once in plain words.
- Mixed selections display mixed state. Arrow stepping applies to each selected item's own value.
- Mouse wheel must not unexpectedly change a focused numeric value.
- Unit is visible in the control, not split inconsistently between a title and a raw number.

## 3. Selection and scope

- Picking an item must not change its geometry or any other item's value.
- A picked cell/form cell formats only the selected cell, not every cell in the form.
- Multi-selection operations state their scope clearly.
- Locked items remain visible and selectable where appropriate; move/resize capability is explicit and consistent.
- Selection is based on stable item IDs, not fragile array positions.

## 4. Geometry and layout

- One geometry engine owns item bounds, frame, cell placement, rotation, code bounds and print layout.
- The editor, status bar, preflight, preview and print consume the same calculated geometry.
- Changing label size, shape or sheet must not silently move or shrink existing items.
- Items outside the label remain visible and are reported with a direct action to move them.
- Split/fill/dock/insert/paste/drop/merge use one cell-placement model.
- Images preserve aspect ratio by default; crop/reset are explicit operations.
- Shapes do not silently change the label's dimensions.
- Panel sizes derive from content and available space; fixed minimums are explicit and never silently squeezed.

## 5. Undo and redo

- One committed user operation creates one undo step.
- A sequence of keystrokes in a value editor is one step after commit.
- Escape cancels the uncommitted edit.
- Undo history is scoped to the design/document.
- Switching designs or selections is not an edit.
- Opening/importing a different document resets incompatible undo history.
- Undo restores both data and selection by stable ID where the item still exists.

## 6. Preflight and feedback

- One preflight engine supplies findings to editor, Generate and Print.
- Findings have stable IDs, severity, plain-language message and remediation.
- The editor must not say an overlap is safe unless the overlap rule actually evaluated it.
- Disabled controls remain visible with a clear reason; do not hide options that are unavailable in the current context.
- A quality warning/error does not lock the user's Print/Save PDF/Reprint choice.
- A changed output setting requires regeneration and rechecking before output, with a clear explanation.

## 7. Design system

- Use OneMeet Kit 3.1.1 as the pinned UI component/token baseline.
- One source of truth for colours, typography, spacing, density, focus, elevation and motion.
- No hard-coded per-screen colours/sizes where a shared token exists.
- Keyboard navigation and visible focus are required.
- Respect reduced-motion preferences.
- Light and Dark must preserve the same information and operation.
- Prefer one component with options over duplicated lookalike components.

## 8. Acceptance tests

Every control change should include focused tests for:
- commit and cancel semantics;
- empty, invalid, decimal-comma and unit input;
- min/max/step and mixed values;
- keyboard and pointer interaction;
- selection scope and multi-selection;
- undo/redo;
- Light/Dark and focus;
- persistence round-trip;
- generated/printed output consistency where the control affects output.

A screenshot alone is not proof of correct control behaviour. Use interaction tests and model-state assertions first, then visual evidence.
