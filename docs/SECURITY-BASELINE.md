# Security Baseline

## 1. Public repository rules

Assume all commits and repository content are publicly visible and may remain accessible in Git history. Never commit:
- passwords, API tokens, OAuth secrets, private keys, certificate private material, signing credentials, or licence keys;
- customer labels, personal data, production databases, private logs, or confidential documents;
- proprietary assets unless the owner has confirmed rights and repository visibility is appropriate.

Use environment variables or an approved secret manager for runtime secrets. If a secret is committed, revoke/rotate it immediately; deleting the file alone is not sufficient.

## 2. Electron

- `nodeIntegration: false`, `contextIsolation: true`, and sandboxing enabled for renderer windows.
- Strict Content Security Policy; avoid `unsafe-eval` and remote executable content.
- Preload exposes a minimal, allow-listed API via context bridge.
- Validate IPC sender/frame and every payload at runtime.
- Restrict filesystem operations to approved roots and safe operations.
- Deny permissions by default; allow only explicitly required permissions.
- Block untrusted navigation and mediate external URLs.
- Do not expose generic shell, arbitrary filesystem, or unrestricted IPC methods to renderer.
- Keep Electron and dependencies updated through reviewed changes.

## 3. Untrusted files and content

Treat imported spreadsheets, CSV, archives, images, SVG, PDF, templates, filenames, and metadata as hostile.
- enforce file and decompressed-size limits;
- defend against path traversal, symlink escape, and archive bombs;
- validate MIME/type using content as well as extension;
- parse in a constrained process/worker where appropriate;
- neutralise or reject scripts, macros, external references, and unsafe SVG/HTML;
- never execute imported content;
- stage and validate before committing data;
- avoid leaking local paths or file contents in logs.

## 4. Data protection

Collect and retain only what the feature needs. Redact sensitive values from logs. Encryption at rest should be based on a documented threat model and platform capabilities. Do not transmit project contents to external AI or cloud services without explicit owner approval and user-facing disclosure where required.

## 5. Dependencies and supply chain

- Commit the chosen package manager lockfile.
- Review dependency provenance, maintenance, vulnerabilities, and licence.
- Run `npm audit --audit-level=high` in CI; the current Electron 44.13.3 lockfile reports 0 vulnerabilities.\n- Run automated secret scans.
- Produce an SBOM for release artefacts.
- Pin CI actions to immutable reviewed SHAs.
- Avoid unmaintained or unnecessary dependencies.

## 6. Threat-model focus

Maintain threat models for:
- renderer ↔ preload ↔ main IPC;
- file import/export and archive extraction;
- project persistence, backup, and restore;
- printer discovery and job submission;
- licensing, activation, and update delivery;
- external links and any network communication.

For each, document assets, trust boundaries, attacker capabilities, abuse cases, mitigations, and residual risks.
