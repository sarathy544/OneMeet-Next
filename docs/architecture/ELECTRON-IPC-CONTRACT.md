# OneMeet Next — Electron IPC Contract

## 1. Boundary

Renderer is untrusted. Electron main is privileged. Preload is the only renderer-facing bridge.

```text
Renderer UI
  -> application command/query interface
  -> typed preload API
  -> validated IPC request
  -> Electron main adapter
  -> application use case / platform port
  -> result mapped to a safe response
```

Domain/application packages must not import Electron modules or access the renderer global.

## 2. API design rules

- No generic `invoke(channel, ...args)` API exposed to the renderer.
- Expose named methods grouped by capability (files, print, display, project).
- Each method has a typed request/response contract and runtime validator.
- Main validates sender frame, origin, channel, payload shape, payload size and authorization.
- Renderer-supplied paths are never trusted; main resolves paths through user-selected handles/approved roots.
- Use explicit error codes and safe plain-language messages; do not leak stack traces or secrets.
- Return structured data, not Electron objects or Node handles.
- Event subscriptions return an unsubscribe function and are cleaned up on component disposal.
- Apply rate/size limits to high-volume events and long-running operations.
- Avoid broad listener removal that can affect unrelated consumers.

## 3. Privileged capabilities

Potential API groups:
- files: open/save dialogs, import/export through user-approved file handles;
- print: enumerate printers, resolve capabilities, submit frozen output, query job status;
- display: current display scale and change notifications;
- app: version, safe restart, update status;
- diagnostics: user-controlled support bundle creation and redacted logs.

Licensing and update capabilities are separate high-risk APIs and are not part of the first shell unless required and threat-modelled.

## 4. Security defaults

- `nodeIntegration: false`;
- `contextIsolation: true`;
- `sandbox: true`;
- strict CSP with no remote script execution and no unsafe eval;
- deny permissions by default;
- block untrusted navigation and new windows unless explicitly handled;
- reject IPC from subframes, unexpected origins and destroyed windows;
- validate every payload at runtime;
- no raw shell or arbitrary filesystem API in preload.

## 5. Contract testing

For every exposed method test:
- valid request;
- malformed type;
- missing required field;
- oversized payload;
- unauthorized sender/frame;
- unexpected origin;
- repeated/concurrent call;
- platform failure;
- cancellation/timeout where applicable.

The contract package should be usable by both renderer and main process without importing Electron.
