---
name: pure-build
description: Use when implementing an approved slice or feature, or when bootstrapping the first runnable skeleton in an empty repository. Detects the repository's real stack and commands, enforces test-first vertical slice delivery, runs the full suite, and records evidence before committing.
license: MIT
compatibility: Works in any Agent Skills-compatible harness. Optional fresh-context helpers, worktrees, browser, or containers improve verification; inline fallbacks apply.
metadata:
  author: pure-skills
  version: "0.1.0"
---

# Pure Build — failing test, minimal code, full proof

## Core principle

**No new production behavior without a failing test first**, except explicitly approved exceptions (throwaway prototypes, generated code, pure config/docs). Work one approved slice at a time and keep the baseline green.

## Preconditions

- An approved slice from `docs/plans/<slug>.md` (or an explicit small task under `pure-flow`'s shortcut).
- If non-trivial work has no approved plan, stop and use `pure-plan`.
- If the task is diagnosing a bug/failure, use `pure-debug` instead.

## Step 1 — discover and check the baseline

Read `AGENTS.md`, manifests, lockfiles, CI config, and docs to find exact commands for:

- tests (targeted + full suite)
- typecheck / compile / lint / format check
- build and app startup (if applicable)
- migrations or code generation

Run the baseline full test/check commands before editing. If the baseline fails, report it and ask whether to fix first or branch from a known-good state. Do not mix pre-existing failures with your changes.

## Step 2 — greenfield walking skeleton

In an empty/new repository, the first slice is the **walking skeleton**:

- minimal runnable app or library using the stack chosen in the spec,
- test runner with one meaningful smoke/behavior test,
- lint/format/typecheck/build commands wired so they can fail,
- CI workflow that runs the same checks as local,
- environment/config validation and a committed example env (no real secrets),
- `README` with setup/run/test commands, `.gitignore`, license if missing.

No feature beyond what proves the skeleton end-to-end. See [walking skeleton](references/walking-skeleton.md).

## Step 3 — implement one slice test-first

Follow [TDD loop](references/tdd-loop.md):

1. Re-read the slice acceptance criteria and interfaces it produces/consumes.
2. Confirm the test seam with the user only if it is a new public interface and ambiguous.
3. Write one minimal test for the next behavior through a public interface.
4. Run it and **observe it fail for the expected reason**. If it passes, the test is wrong or behavior already exists — investigate.
5. Write the minimal implementation to pass.
6. Run the targeted test, then the full suite plus typecheck/lint/build.
7. Refactor only while green; never mix unrelated cleanup into the slice.
8. Record evidence in the run ledger and make an atomic commit if the repo workflow expects commits. Do not push without permission.

Stop the slice when its acceptance criteria and required checks pass. Do not start the next slice automatically; route through `pure-verify`.

## Prohibitions

- Skipping, deleting, or weakening existing tests to make checks pass.
- Using ignore flags (`--no-verify`, `skip`, `xfail`) without explicit approval and a linked issue.
- Mocking internal collaborators instead of system boundaries; tautological assertions.
- Committing secrets, real `.env` files, or unrelated changes.
- Refactoring unrelated code or expanding scope beyond the slice.
- Claiming success without reading command output and exit codes.

## Stop and escalate

Stop and report with evidence when:

- The slice needs changes to more than ~5 files or crosses unexpected modules.
- Required behavior is ambiguous or conflicts with the spec.
- Baseline checks cannot be made green.
- The same test/fix attempt fails 3 times (route to `pure-debug`).
- An action is destructive, externally visible, costly, or touches production.

## Rationalization table

| Excuse | Counter |
|---|---|
| "I'll write tests after it works." | Write the failing test first; exceptions need explicit approval. |
| "The test is hard to write." | Simplify the seam/public interface or use a boundary fake; don't skip the proof. |
| "Full suite takes too long." | Run the targeted test during the loop and the full required suite before completion. |
| "Unrelated test is failing anyway." | Baseline must be understood first; report and separate it. |
| "I'll fix this nearby cleanup too." | Out-of-scope work goes to the plan/backlog, not this slice. |

## Red flags

- Production file edited before any failing test.
- Test changed to match buggy output.
- "Passes locally" with no command output recorded.
- Many files changed without plan update.
- Commit includes unrelated churn.

## Handoff

Record a brief run note in `.pure/runs/<run-id>/evidence.md` and call `pure-verify` before declaring the slice complete. Next slice returns here after verification.
