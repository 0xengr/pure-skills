# Evidence ledger format

Write `.pure/runs/<spec-slug>/evidence.md` where `<spec-slug>` matches `docs/specs/<slug>.md`, or is a short kebab-case task slug when there is no spec. Reuse the same folder across build, verify, review, secure, and ship. Keep it factual and short.

```markdown
# Evidence: <task/slice>

Verdict: Verified | Partially verified | Not verified
Commit: <full sha or working tree>
Date (UTC): YYYY-MM-DDTHH:MM:SSZ
Claim: <what is being claimed>
Verifier: <agent/session identifier or "same context">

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

The report starts with `Verdict:` and `Commit:` before any other fields.

## Ownership and writers

- `pure-build` appends `## Slice build evidence — <slice>` sections for red → green tests, commands, and commit SHA. It preserves all existing content and does not update the verification verdict; if it creates the file, start with `Verdict: Not verified` and `Commit`.
- `pure-verify` owns the top-level `Verdict`, `Commit`, acceptance table, verification commands, runtime checks, and gaps. It updates those after fresh checks and preserves every `pure-build` section.
- A later verify run after new commits updates `Commit` and `Verdict`; stale evidence for an older commit is not proof for the new head.

## Rules

- Include actual output excerpts or artifact paths, not just "passed".
- Mark unperformed checks plainly; never fabricate results.
- Record failures honestly; failing evidence is still evidence.
- Never put secrets, tokens, real user data, or full sensitive logs in the ledger.
