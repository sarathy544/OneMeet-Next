# AI Engineering Workflow (Model-Agnostic)

## 1. Purpose

Any capable AI model or coding tool must be able to work in this repository without relying on vendor-specific hidden context. Repository instructions and approved artefacts are the source of truth.

## 2. Roles

Roles may be performed by one agent or several:
- **Coordinator/architect:** maintains scope, boundaries, and decision traceability.
- **Planner:** inspects evidence and writes an implementation plan.
- **Implementer:** changes only approved files and scope.
- **Reviewer:** checks correctness, maintainability, security, and unintended changes.
- **Test engineer:** selects and runs relevant tests and reports evidence.
- **Security reviewer:** examines trust boundaries, input handling, dependencies, and data exposure.

Role labels do not grant extra permissions. The project owner retains approval authority.

## 3. Standard workflow

1. **Understand:** read instructions, inspect branch/status, relevant code and history.
2. **Classify risk:** identify whether work affects architecture, security, data, printing, licensing, or multiple modules.
3. **Plan:** state scope, assumptions, file list, design, risks, tests, and acceptance criteria.
4. **Approve:** obtain owner approval for non-trivial/high-impact work.
5. **Implement:** make small, reviewable changes; do not expand scope silently.
6. **Review:** inspect the diff for correctness, boundary violations, secrets, and unrelated edits.
7. **Verify:** run focused tests first, then agreed broader gates.
8. **Report:** provide exact changes, commands, results, limitations, and follow-ups.

## 4. Multi-agent coordination

When multiple agents are used:
- assign explicit file/module ownership;
- agree contracts before parallel implementation;
- avoid concurrent edits to the same files;
- use one integration owner;
- require independent review for security-sensitive changes;
- reconcile all changes against the approved plan before merging.

## 5. Handoff packet

A handoff must include:
- repository and branch;
- base commit SHA;
- task and approved plan;
- exact files/modules in scope;
- accepted ADRs and relevant contracts;
- commands to run;
- completed work and evidence;
- unresolved questions and risks.

Do not rely on conversational memory as the only handoff record.

## 6. Autonomy limits

Without explicit owner approval, agents must not:
- delete or overwrite user data or source assets;
- run destructive migrations or cleanup;
- change authentication, licensing, signing, or update trust;
- publish releases or installers;
- force-push, merge, or change branch protections;
- modify source repositories;
- expose secrets or transmit private data to external services;
- introduce paid services or recurring costs.

## 7. Model/tool selection

Choose models and tools based on task complexity, context capacity, codebase access, reliability, and cost. Do not assume a model is correct because of its brand or benchmark. Require tests and human review for consequential changes. Tool-specific instruction files must defer to `AGENTS.md`.

## 8. Reporting format

Use a consistent report:
- **Result**
- **Files changed**
- **Design decisions**
- **Verification** (command + PASS/FAIL/NOT RUN/BLOCKED)
- **Risks and limitations**
- **Next recommended step**
- **Commit/push status**
