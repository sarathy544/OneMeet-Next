# Mandatory Instructions for All Contributors and AI Agents

These instructions apply to every human and AI tool, regardless of vendor, model, editor, or agent framework. If a tool has its own instruction file, that file must defer to this document.

## 1. Read before acting

Before changing code or project documentation, read:
- `README.md`
- `docs/FOUNDATION-CONSTITUTION.md`
- `docs/ARCHITECTURE.md`
- `docs/MIGRATION-STRATEGY.md`
- `docs/AI-ENGINEERING-WORKFLOW.md`
- `docs/QUALITY-GATES.md`
- `docs/SECURITY-BASELINE.md`
- all relevant Architecture Decision Records (ADRs)

Inspect the actual repository state and current branch. Never assume a previous chat summary reflects the latest code.

## 2. Authority and approvals

The project owner is the final decision-maker. AI agents may analyse, recommend, plan, implement approved scope, and report evidence; they may not silently redefine product requirements or architecture.

For non-trivial work, produce a plan that states:
- goal and user-visible behaviour;
- current evidence and assumptions;
- files/modules expected to change;
- proposed design and alternatives considered;
- risks, security/privacy implications, and migration impact;
- tests and acceptance criteria;
- items explicitly out of scope.

Wait for explicit owner approval before implementation when the work changes architecture, data formats, persistence, security boundaries, licensing/authentication, printing behaviour, migration semantics, or multiple modules.

Do not commit, push, merge, publish a release, change repository visibility/settings, alter source repositories, or perform destructive operations unless explicitly authorised.

## 3. Source repositories are references only

- OneMeet QR Code V3 is the primary product-behaviour reference at commit `ee229ff0d9509e26a29d6d4eca3fe6d1cff72eec`.
- OneMeet Kit is the current standards/reference source.
- OneMeet Kit Old is historical reference only.
- Reconfirm and record SHAs before relying on source content.
- Never write to, rebase, clean, or otherwise mutate those repositories as part of this project.
- Do not wholesale-copy legacy code. Inventory behaviour and dependencies, then classify each item as Port, Rebuild, Reuse, Retire (owner approval required), or Defer.

## 4. Engineering rules

- New application code should use strict TypeScript unless an approved ADR says otherwise.
- Keep domain and application logic independent of React, Electron, the database, filesystem, and printer SDKs.
- Enforce dependency inversion through explicit ports and adapters.
- UI components must not directly access persistence, filesystem, or privileged operating-system APIs.
- Validate all external input at runtime; TypeScript types alone do not validate untrusted data.
- Electron renderer must not receive Node.js or unrestricted Electron capabilities.
- Keep IPC contracts typed, narrow, versioned where compatibility matters, and runtime-validated at both boundaries.
- Use explicit schema migrations for persisted data and import/export formats.
- Prefer a modular monolith. Do not introduce microservices, Kubernetes, event sourcing, CQRS, or GraphQL without a demonstrated requirement and approved ADR.
- Reuse Kit assets or packages only after checking compatibility, ownership, licence, maintenance, and dependency implications.

## 5. Tests and evidence

Run the narrowest relevant tests first. Run broader suites at an agreed quality gate or when the owner requests them. Report exact commands and outcomes.

Never claim a test, build, security scan, manual printer test, or audit passed unless it was actually run and its output supports that claim. Distinguish:
- PASS — command ran and passed;
- FAIL — command ran and failed;
- NOT RUN — not executed;
- BLOCKED — could not run, with reason;
- NOT APPLICABLE — explain why.

Do not weaken, delete, skip, or rewrite tests merely to make a change pass. Any intentional test change needs a rationale.

## 6. Security and public repository

Treat all inputs, imported files, filenames, metadata, images, SVGs, templates, and IPC payloads as untrusted. Do not commit secrets or personal/customer data. Do not send source code, user data, or project artefacts to external AI services without owner approval and an appropriate data-handling review.

## 7. Completion report

Every completed task must report:
1. summary of behaviour or documentation delivered;
2. exact files changed;
3. important design decisions;
4. commands/tests actually run and their status;
5. checks not run and why;
6. known risks, limitations, and follow-up work;
7. whether any commit/push occurred.

Be concise, factual, and evidence-based. Do not hide uncertainty.
