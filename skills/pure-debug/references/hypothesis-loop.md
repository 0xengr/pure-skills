# Hypothesis loop

Required debugging ledger: `.pure/runs/<spec-slug>/debug.md`, where `<spec-slug>` matches `docs/specs/<slug>.md` or is a short kebab-case task slug when there is no spec. Create it at Step 1 and keep it current; `pure-verify` and `pure-review` read it. It starts with status and commit SHA:

```markdown
# Debug: <symptom>

Status: investigating | blocked | fixed
Commit: <full sha or working tree>

## Reproduction command
`<command>`
Expected: ... Actual: ...
Failure observed: yes/no (timestamp/run id)

## Minimized repro
...

## Hypotheses
| # | Hypothesis | Prediction if true | Experiment | Result |
|---|------------|--------------------|------------|--------|
| 1 | ...        | ...                | ...        | ...    |
| 2 | ...        | ...                | ...        | ...    |

## Root cause
Evidence:
- file:line / log / observed output

## Regression test
Test name/file: ...
Red before fix: observed
Green after fix: observed
Full suite: command + result
```

## Guidance

- A hypothesis must be falsifiable: state what you expect to see if true and what you expect if false.
- Instrument boundaries (inputs/outputs at module, service, process, or storage edges), not every line.
- For time/state bugs, record sequence and timestamps; for concurrency bugs, favor deterministic reproductions (seeds, barriers, fake clocks).
- Redact secrets from commands, logs, and repro files.
- Set overall `Status` to `investigating`, `blocked`, or `fixed`; a fresh session resumes from this file and `state.md`.
- After three failed hypotheses/fix attempts, set `Status: blocked`, pause, and escalate with the table above.

## Escalation message shape

```text
Blocked on root cause for: <symptom>
Reproduced: yes | flaky | no
Evidence: <experiments and outputs>
Ruled out: <causes>
Need from owner: <access/artifact/decision>
```
