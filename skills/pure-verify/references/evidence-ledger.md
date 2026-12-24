# Evidence ledger format

Write `.pure/runs/<run-id>/evidence.md` (run id: timestamp or short slug). Keep it factual and short.

```markdown
# Evidence: <task/slice>

- Date (UTC): YYYY-MM-DDTHH:MM:SSZ
- Commit: <sha or working tree>
- Claim: <what is being claimed>
- Verifier: <agent/session identifier or "same context">

## Acceptance criteria

| Criterion | Check | Result | Evidence |
|---|---|---|---|
| ... | `command` | pass/fail/unperformed | exit code, output excerpt, artifact path |

## Commands run

### <check name>
- cwd: <dir>
- command: `<exact command>`
- exit code: <0/nonzero>
- output excerpt:
```text
...
```

## Runtime / manual checks

- <check>: performed/unperformed — why; result/artifact

## Gaps
- <anything not verified or failing>
```

## Rules

- Include actual output excerpts or artifact paths, not just "passed".
- Mark unperformed checks plainly; never fabricate results.
- Record failures honestly; failing evidence is still evidence.
- Never put secrets, tokens, real user data, or full sensitive logs in the ledger.
