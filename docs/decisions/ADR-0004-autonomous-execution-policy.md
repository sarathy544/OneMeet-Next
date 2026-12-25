# ADR-0004: Autonomous, Evidence-Backed Project Execution

- **Status:** Accepted — owner instruction
- **Date:** 2026-12-25

## Context

The owner explicitly instructed the assistant to continue OneMeet Next work autonomously without stopping to ask routine questions or permission at every phase.

## Decision

The project is authorised to proceed in small, reviewable phases without routine approval prompts. This includes source inspection, documentation, reversible architecture decisions, implementation, focused verification, and normal commits to the OneMeet Next repository.

Material decisions must be recorded in ADRs. When evidence is incomplete, prefer a reversible choice and record the uncertainty. The owner remains the final decision-maker and may revise any decision.

## Hard stops

This authorisation does not permit:
- deleting or overwriting user data or source assets;
- force-pushing or rewriting history;
- changing repository visibility/settings;
- modifying the three source repositories;
- copying private source code or confidential assets into this public repository;
- creating, exposing, or handling production secrets/private signing material;
- making customer-impacting licensing, authentication, payment, signing, or update-trust changes;
- publishing releases/installers;
- incurring paid or recurring service costs.

For a hard-stop item, continue safe analysis and prepare the required decision, but do not perform the restricted action.

## Consequences

AI agents should not ask the owner to approve each ordinary phase. They should continue until a genuine hard stop, missing external capability, or evidence-based blocker is reached, and then report the exact limitation.
