# Plan format

```markdown
# Plan: <slug>

Status: draft | approved
Source spec: docs/specs/<slug>.md
Owner: <name>
Execution: sequential | parallel-independent

## Goal
One paragraph tying the plan to the spec outcome.

## Slices

### S1 — <name>
- Depends on: none
- Goal: ...
- Areas/files: ...
- Interfaces: produced / consumed
- Acceptance criteria:
  - [ ] ...
- Write first test(s): ...
- Verification:
  - `command` → expected result
- Risks / rollback: ...
- Status: todo | in-progress | done

### S2 — <name>
- Depends on: S1
...

## Dependency edges
S1 -> S2 -> S3

## Checkpoints
- After S2: run full suite and review behavior with user (if applicable).

## Out of scope
- ...

## Stop conditions
- Spec ambiguity or conflicting constraints
- Baseline tests failing before changes
- Irreversible/externally visible action requiring approval
- More than 3 failed fix attempts on the same issue
```

## Quality bar

- Every acceptance criterion in the spec maps to at least one slice.
- Each slice has at least one test that would fail without the slice.
- Each verification command exists in the repository or CI config.
- No slice is "refactor everything"; unrelated refactors are separate or out of scope.
- Write the plan as `Status: draft`; change it to `Status: approved` only after explicit user approval. `pure-build` sets one slice to `Status: in-progress`, ticks completed acceptance checkboxes (slice and matching spec criteria), and sets `Status: done` only after required checks pass fresh; failed verification reopens it to `in-progress`. All other slices stay `Status: todo`.
