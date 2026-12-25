# V3 — Electron, IPC and Data Boundary Map

- Source: OneMeet QR Code V3
- Commit: `ee229ff0d9509e26a29d6d4eca3fe6d1cff72eec`
- Status: selected-file inspection; not a full handler-by-handler security sign-off.

## 1. Electron process boundary

Observed design:
- Renderer pages are served from a custom `app://` origin rooted at the configured web folder.
- BrowserWindow uses `contextIsolation: true`, `nodeIntegration: false`, and `sandbox: true`.
- Preload uses `contextBridge` and exposes `window.oneBrowser`; renderer does not receive unrestricted Node.js access.
- Shared desktop Kit wraps IPC handlers with a sender-frame/origin check and has a restrictive CSP module.
- Project-specific handlers are registered from `desktop/main.js`; shared print, file, display and window capabilities are owned by the desktop Kit.

These are strong patterns to retain. Every new privileged operation must have a narrow contract, runtime validation, sender/origin validation, and a focused negative test.

## 2. IPC surface size observed

Static extraction from the inspected files found:
- 43 named bridge calls exposed in `desktop/preload.js` through the `call(...)` helper;
- 18 literal project-specific `ipcMain.handle/on` registrations in `desktop/main.js`;
- additional shared Kit channels are registered dynamically using the configured IPC prefix, so the 18 count is not the total application IPC count.

### Project-specific handler names observed

- `cl:excel.loadTemplate`
- `cl:excel.read`
- `cl:backup.write`
- `cl:backup.list`
- `cl:backup.choose`
- `cl:backup.read`
- `cl:backup.open`
- `cl:log`
- `cl:support.openLogs`
- `cl:tools.there`
- `cl:tools.remove`
- `cl:device`
- `cl:trial.first`
- `cl:trial.keep`
- `cl:trial.labels`
- `cl:trial.labelsKeep`
- `cl:hardware`
- `cl:licence.prove`

The preload also exposes grouped methods for printing, files, memory, work status, zoom, theme, display, backup, module availability/removal, device/hardware identity, trial/licence, Excel, support and printer queue.

## 3. High-priority IPC review

For each exposed method, create a contract record with:
- renderer caller and intended user action;
- allowed arguments and maximum sizes;
- sender/frame/origin rule;
- main-process validation and authorization;
- filesystem/network/native side effect;
- return/error contract;
- rate/timeout and cancellation behaviour;
- tests for valid, malformed, oversized, unauthorized and repeated calls.

Specific review targets:
- `cl:tools.remove` is a recursive filesystem deletion of the web modules directory in a restricted non-packaged mode. The code includes mode and path guards, but the operation should be reviewed for necessity, exact-root resolution, symlink/path edge cases, and confirmation/approval semantics before migration.
- Workbook and mapping-template handlers parse untrusted files in the privileged process. Preserve strict limits and consider moving expensive parsing into a constrained worker/utility process with a narrow result contract.
- Backup read/open/write paths need schema/version validation, atomicity and restore safety.
- Licence and hardware identity operations must not leak secrets or private signing material through logs or renderer contracts.
- Preload event subscriptions must have explicit unsubscribe/lifecycle behaviour; avoid broad listener removal that could affect another subscriber.

## 4. Persistence observed

The inspected V3 web Kit store uses IndexedDB:
- database name: `custom-label`;
- object store: `kv`;
- one key/value store, loaded into an in-memory map on startup;
- writes are persisted immediately;
- batch operations are designed as one atomic IndexedDB transaction;
- a failed write is surfaced so the UI does not claim unsaved state is durable.

Documented key families include:
- `settings`;
- `list:<id>`;
- `views`;
- `list-order`;
- `licence`.

The product adds further key families, including per-table job settings/drafts/ignored issues and persistent `print-job:<id>` records. Exact complete key inventory must be generated from all store access sites before schema design.

This is local-first browser persistence inside Electron's configured user-data/session-data location. It is not a server database and should not be casually replaced with a relational schema without mapping data semantics and migration requirements.

## 5. File and interchange formats

Inspected source contracts include:
- label design schema 3, with versioned design file envelopes and ordered migration steps;
- job bundle envelopes for design, list and job data;
- external job files carry source inputs and create a new pending proof on import; they do not import an already trusted/approved print set;
- backup JSON with explicit size validation;
- mapping template JSON with allow-listed fields.

Unknown fields are intentionally preserved in label designs for forward compatibility. Do not silently strip unknown fields during migration. The new format strategy must specify round-trip fidelity, compatibility, integrity, staged import and rollback.

## 6. New architecture mapping

| Existing responsibility | OneMeet Next target |
|---|---|
| IndexedDB store | Persistence adapter behind repository ports |
| label-file / job-bundle | Versioned import/export contracts and migration services |
| main.js IPC handlers | Electron main adapter with explicit application commands |
| preload bridge | Minimal typed, allow-listed renderer API |
| project-payload / kit payload | Runtime validation package at trust boundaries |
| native-printer / PDF | Printing adapter and print-job application service |
| licence-gate / trial-labels | Isolated licensing/trial context with threat model |
| app-log / problem-report | Redacted diagnostics and support adapter |

## 7. Verification limits

This document maps selected source structures and names. It does not certify every IPC handler, every exposed method, every filesystem path, or the full persistence key set. Those require the dedicated detailed review and tests before implementation.
