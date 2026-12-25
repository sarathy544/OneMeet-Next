# Electron Shell — Initial Threat Model

- Scope: initial OneMeet Next Electron shell, before product file/import/printing capabilities.
- Status: baseline threat model; update when a privileged capability is added.

## 1. Assets

- Renderer integrity and the trust boundary between renderer and main.
- Application files loaded by the custom `app://bundle` origin.
- User's local project data (not yet connected to the shell).
- OS capabilities that may be added later: filesystem, native print, dialogs, updates and device identity.

## 2. Trust boundaries

| Boundary | Trust level | Controls |
|---|---|---|
| Renderer DOM and user input | Untrusted | no Node integration; context isolation; sandbox; CSP |
| Preload bridge | Narrow trusted adapter | fixed API only; no generic channel or raw Node objects |
| IPC request | Untrusted until validated | sender, main frame, origin and payload checks |
| Main process | Privileged | allow-listed operations only; no arbitrary renderer paths |
| Packaged renderer assets | Trusted only after path resolution | custom protocol, root containment, realpath containment |
| External websites/files | Untrusted | no external navigation, popup or remote executable content |

## 3. Threats and current mitigations

| Threat | Current mitigation | Remaining work |
|---|---|---|
| Renderer escapes to Node | `nodeIntegration: false`, sandbox and context isolation | verify in packaged Windows runtime |
| Compromised renderer invokes arbitrary IPC | one named method; exact webContents/main-frame/origin check | payload schemas when new methods are added |
| Malicious navigation or popup | block non-app navigation, redirects and new windows | test in packaged runtime |
| Path traversal to local files | decoded path validation and root containment | integration test custom protocol end-to-end |
| Symlink escape from renderer root | realpath root and asset; compare canonical paths | test on Windows NTFS and packaged ASAR |
| Script injection | no inline script, strict self-only script CSP, no unsafe eval | add security regression tests for every new asset type |
| Permission abuse | permission requests and checks denied by default | add explicit reviewed allow-list only if required |
| WebView injection | webview disabled and attach event denied | none for current scope |
| Secret exposure through preload | no secret or filesystem API exposed | future licensing API requires separate ADR/threat model |

## 4. Current IPC contract

Only `app:get-version` is exposed. It accepts no renderer payload. The main process checks:
- sender equals the current BrowserWindow webContents;
- sender frame exists;
- sender frame is the main frame;
- sender frame URL uses the exact `app://bundle` origin.

The preload exposes only `oneMeet.app.getVersion()`. It does not expose generic `invoke`, `send`, event subscription or Node APIs.

## 5. Known limitations

- A Windows GitHub Actions headless Electron smoke test has launched the real runtime, loaded the `app://bundle` renderer, called the preload bridge and received `app.getVersion()` through IPC. No packaged installer or manual interactive GUI review has been performed.
- Asset path checks have unit tests, but the custom protocol response path has not yet been exercised in a real Electron process.
- No filesystem, printer, licensing, updater, external network or customer-data capability is implemented.
- CSP and permission behaviour require packaged runtime verification.
- This threat model is not a formal penetration test or security certification.

## 6. Required before adding a privileged feature

For each capability, record:
1. asset and threat;
2. exact user-visible use case;
3. narrow API request/response schema;
4. sender and origin checks;
5. path/permission/size/rate limits;
6. failure and cancellation semantics;
7. positive and negative tests;
8. logging and data minimisation;
9. owner decision for high-impact trust changes.
