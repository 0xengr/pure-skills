---
name: pure-grill
description: Use when starting a new project, changing an existing codebase, or turning an unclear request into an approved specification. Grills the user one decision at a time, gathers facts from the repository, records product/design/security/quality principles, and writes or updates the spec before implementation begins.
license: MIT
compatibility: Works in any Agent Skills-compatible harness. Optional read-only reconnaissance helpers improve speed; ask questions in plain chat when no question tool exists.
metadata:
  author: pure-skills
  version: "0.1.0"
---

# Pure Grill — facts, decisions, and an approved spec

## Core principle

The agent finds facts; the human makes decisions. Do not write production code, scaffold the app, install dependencies, or start implementation until the user explicitly approves the spec. Tiny changes may use the `pure-flow` small-task shortcut instead.

## Step 0 — choose the mode

- **New project:** directory has no meaningful source code, or the user asks to start fresh.
- **Existing change:** codebase exists. Inspect it before asking anything the repository can answer.
- **Repair:** if the need is only to diagnose/fix a bug, route to `pure-debug` instead.

## Step 1 — reconnaissance (existing repos first)

Read repository evidence before asking questions:

1. `AGENTS.md` and any referenced docs.
2. `README`, manifests, lockfiles, build/test/lint/typecheck commands, CI config.
3. `docs/PRODUCT.md`, `docs/DESIGN.md`, `docs/SECURITY.md`, `docs/QUALITY.md`.
4. Recent history and relevant code paths; note existing conventions and constraints.
5. Note missing facts until they are decisions.

Use [repo recon](references/repo-recon.md) for the checklist. Summarize findings in a few bullets so the user can correct wrong assumptions.

## Step 2 — question frontier

Ask **one question at a time** (or one small set only when the harness genuinely groups questions) until no decision blocks the spec. Each question includes:

- A recommended answer and brief why.
- The decision it unlocks.
- Only ask decisions; look up facts yourself.

Technique, stop conditions, and examples are in [questioning](references/questioning.md). For an existing repo, write delta specs; do not rewrite history.

## Step 3 — durable project context

Create only what is missing or materially outdated, keeping each file concise:

- `docs/PRODUCT.md` — users, problem, outcomes, principles, non-goals.
- `docs/DESIGN.md` — architecture, boundaries, stack, conventions, data flow.
- `docs/SECURITY.md` — threat model: principals, assets, wanted/not-wanted, invariants, trust boundaries, assumptions (mark assumptions explicitly).
- `docs/QUALITY.md` — definition of done, measurable constraints, ratchets, test expectations.
- `AGENTS.md` — workspace map: how to run tests/build/lint, pointers to docs, approval boundaries.

Templates are in [artifact templates](references/artifact-templates.md). Keep `AGENTS.md` short and link to the docs. Write `docs/SECURITY.md` with `Status: draft` until the owner confirms it; set `Status: approved` only after explicit owner approval and keep unresolved points marked `(assumed)`.

## Step 4 — write the spec

For non-trivial work, write `docs/specs/<slug>.md` with `Status: draft` and:

- Problem and desired outcome.
- Users/affected callers and current behavior (for changes).
- Acceptance criteria that are observable and testable.
- Non-goals / out of scope.
- Constraints: stack, compatibility, performance, security, data/migration.
- Decisions made and assumptions (marked as assumed).
- Risks and open questions (only non-blocking ones remain).
- Verification plan: commands and runtime checks that will prove success.

Use the spec template in [artifact templates](references/artifact-templates.md).

Run folder: `.pure/runs/<spec-slug>/`, where `<spec-slug>` matches the spec basename (or a short kebab-case task slug when there is no spec). Reuse it across the lifecycle. Write `state.md` there with `Spec`, `Plan`, `Commit`, `Gate`, `Status`, `Pending decision`, and `Next skill`; at this point record `Gate: intent`, `Status: waiting-human`, `Pending decision: spec approval`, `Next skill: pure-plan`.

## Step 5 — intent gate

Present the spec summary, ask for explicit approval, and stop. Only after the user explicitly says yes:

1. Replace `Status: draft` with `Status: approved` in `docs/specs/<slug>.md`.
2. Update `state.md`: `Status: active`, `Pending decision: none`, `Next skill: pure-plan`.
3. Route to `pure-plan`.

If the user declines or asks for changes, keep `Status: draft`, revise, and ask again. Never mark approved from silence, implied consent, or a summary that merely "looks good" without an explicit yes. A downstream skill must stop if the spec is missing or its `Status` is not `approved`. Do not start coding in the same turn as writing the spec.

## Rationalization table

| Excuse | Counter |
|---|---|
| "The repo tells me enough; skip questions." | Facts come from the repo; decisions still need the user, especially non-goals and tradeoffs. |
| "I'll write the spec and start coding to save time." | Stop after the spec; approval is the gate. |
| "Adding these nice-to-haves won't hurt." | Capture non-goals. Unrequested scope is a defect. |
| "I'll just assume the stack." | Ask the one decision that cannot be discovered. |
| "This is urgent." | The spec can be short; the approval gate stays. |
| "They said it sounds good; mark it approved." | Only an explicit yes changes `Status: draft` to `Status: approved` on disk. |

## Red flags

- Asking the user for facts already present in the repository or CI config.
- Asking five questions at once and losing the answer trail.
- Spec with vague acceptance criteria such as "works well".
- Rewriting existing docs without preserving still-valid decisions.
- Starting file creation before approval.

## Handoff

After approval is written to the file, state the spec path and hand off:

```text
Spec: docs/specs/<slug>.md (Status: approved)
Next skill: pure-plan
```
