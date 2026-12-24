---
name: pure-plan
description: Use when an approved spec or clear change request needs to be broken into implementable vertical slices with dependencies, acceptance checks, and verification commands before production code is written. Produces an approved plan artifact with an explicit slice order.
license: MIT
compatibility: Works in any Agent Skills-compatible harness. Optional read-only planners and parallel reviewers improve speed; plan in plain files.
metadata:
  author: pure-skills
  version: "0.1.0"
---

# Pure Plan — vertical slices with evidence

## Core principle

Plan only after the intent gate. Every slice must be independently verifiable and small enough to finish in one focused pass. No production code during planning.

## Preconditions

1. A spec exists at `docs/specs/<slug>.md` with `Status: approved` on disk, or the task is small enough for `pure-flow`'s shortcut.
2. Read the spec, repo instructions, `docs/DESIGN.md`, `docs/QUALITY.md`, constraints, and the relevant code seams.
3. If the spec is missing, its `Status` is missing/`draft`, or it is unapproved for non-trivial work, stop and use `pure-grill`. Do not treat a chat claim of approval as file approval.

## Slice design rules

- **Vertical, not horizontal:** each slice delivers a thin end-to-end behavior (interface → logic → storage/integration → tests), not "all models" then "all UI".
- **Tracer bullet first:** for greenfield work, slice 1 is the walking skeleton (minimal runnable app, test harness, CI, quality commands, env validation, docs). For brownfield work, start with the smallest safe slice that proves the approach.
- **Demoable/testable:** each slice has acceptance criteria and a concrete verification command + expected result.
- **Small:** usually ≤5 files or one cohesive module; split if larger. Wide refactors use expand → migrate → contract slices.
- **Dependencies explicit:** record which slices block which; no cycles.
- **Risk-aware:** isolate migrations, compatibility shims, feature flags, and irreversible changes.
- **Evidence-driven:** every slice names the test(s) to write first and the full checks to run at the end.

See [plan format](references/plan-format.md) for the exact fields.

## Procedure

1. Inspect existing code seams and test setup; note relevant files and constraints.
2. Draft slices in dependency order.
3. Self-review the plan:
   - Every acceptance criterion is covered.
   - No slice is ambiguous or missing a verification command.
   - Types/interfaces between slices line up.
   - No hidden refactor or out-of-scope work.
4. Write `docs/plans/<slug>.md` with `Status: draft`, source spec, slice table (every slice starts `Status: todo` with unchecked acceptance boxes), dependency edges, out-of-scope, stop conditions, and execution mode.
5. Present a compact summary and ask for explicit approval. Stop.

Run folder: `.pure/runs/<spec-slug>/`, where `<spec-slug>` matches the spec basename (or a short kebab-case task slug when there is no spec). Reuse it across the lifecycle. Update `state.md` there (fields: `Spec`, `Plan`, `Commit`, `Gate`, `Status`, `Pending decision`, `Next skill`). After drafting the plan, record `Gate: plan`, `Status: waiting-human`, `Pending decision: plan approval`, `Next skill: pure-build`.

## Gate: plan approval

Do not start implementation until the user explicitly approves the plan (or explicitly delegates approval of low-risk details). Only after an explicit yes:

1. Replace `Status: draft` with `Status: approved` in `docs/plans/<slug>.md`.
2. Update `state.md`: `Status: active`, `Pending decision: none`, `Next skill: pure-build`.
3. Route to `pure-build`.

If the user declines or asks for changes, keep `Status: draft`, revise, and ask again. A downstream skill must stop if the plan is missing or its `Status` is not `approved`. If new facts invalidate the plan mid-build, stop, reset the plan to `Status: draft`, update `state.md` to `Status: waiting-human` with the pending decision, update the plan with the user, and get explicit re-approval; never silently overwrite or re-approve an incomplete plan.

## Execution mode

If the harness supports fresh-context helpers and worktrees, the user may choose parallel slice execution for independent slices. Otherwise execute sequentially. Never run parallel helpers on shared-state slices.

## Rationalization table

| Excuse | Counter |
|---|---|
| "Planning is overhead; the code is obvious." | A short plan is fine, but slices need acceptance + verification fields. |
| "I'll figure out dependencies as I go." | Explicit edges prevent rework and unsafe parallelism. |
| "One big slice is simpler." | Large slices hide risk and make review impossible; split vertically. |
| "I'll include a cleanup refactor in this slice." | Out-of-scope refactors go to non-goals or a separate slice. |
| "They said 'go ahead' before; the plan is approved." | Set `Status: approved` only after the explicit yes for this plan; otherwise stop. |

## Red flags

- Horizontal slices ("all tests first" / "all models first").
- Acceptance criteria that cannot fail.
- Verification command missing or guessed without reading project files.
- More than one slice has no dependency edge and touches the same state.
- Writing code before plan approval.

## Handoff

```text
Plan: docs/plans/<slug>.md (Status: approved)
Slices: <count>
Next skill: pure-build
```
