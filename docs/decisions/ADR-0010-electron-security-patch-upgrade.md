# ADR-0010: Upgrade Electron to Patched 44.13.3

- **Status:** Accepted and implemented
- **Date:** 2026-12-25

## Context

The new `npm audit --audit-level=high` CI gate identified a High severity Electron advisory, GHSA-jr5w-w6x2-84p9 / CVE-2026-115570. The issue concerns compromised eMudhra intermediate certificates and missing blocking in Chromium networking and Node.js TLS/HTTPS/fetch paths. The advisory's fixed Electron 44 branch begins at 44.9.1.

The initial baseline was Electron 44.7.0. Keeping a known vulnerable runtime would be an unacceptable foundation choice even though the current renderer CSP blocks network connections.

## Decision

- Upgrade the pinned Electron version from 44.7.0 to 44.13.3.
- Regenerate and commit the exact npm lockfile using npm, rather than hand-editing package integrity metadata.
- Keep the project on the Electron 44 release line for this foundation slice; no major-version migration is included in this patch.
- Run the high-severity npm audit in CI on every push/PR.
- Keep the Windows runtime smoke enabled against the exact locked Electron binary.

## Verification

GitHub Actions run `51769579199` on commit `8d537428b6c4a1eb52fa87fb3556c7648f51fc75` completed successfully:
- `npm ci --ignore-scripts` — PASS;
- `npm audit --audit-level=high` — PASS, 0 vulnerabilities;
- strict typecheck — PASS;
- 44 Node tests — PASS;
- Windows Electron 44.13.3 runtime smoke — PASS, including renderer/preload IPC and IndexedDB create/list/reload persistence.

## Consequences

The initial Electron dependency is patched according to the advisory, and future dependency updates are checked by CI. A new Electron major or security-sensitive Electron upgrade still requires runtime smoke and release-note review.
