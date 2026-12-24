# Severity and review loop

## Severity definitions

| Severity | Meaning | Blocks merge? |
|---|---|---|
| Critical | Exploitable security issue, data loss/corruption, destructive side effect, core crash, release-breaking defect | Yes |
| Required | Spec violation, functional bug, missing meaningful test for changed behavior, significant compatibility/operability risk | Yes |
| Optional | Worthwhile improvement or follow-up with no immediate correctness failure | No |
| Nit | Style/preference already not enforced by tooling | No |

When unsure between two levels, choose the lower one only if the consequence is genuinely speculative; state the uncertainty.

## Finding shape

```markdown
[Severity] <short title>
Location: <file:line or symbol>
Issue: <what is wrong>
Evidence: <diff snippet, test output, or concrete failure scenario>
Fix: <smallest change or test direction>
```

## Verdict

- `BLOCK` — at least one Critical or Required finding.
- `APPROVE WITH NOTES` — only Optional/Nit findings.
- `APPROVE` — no findings after covering all four axes.

## Fix loop

1. Author fixes Critical/Required findings with tests.
2. Re-review only changed scope plus related tests/evidence.
3. Repeat up to **3 rounds** total.
4. If still blocked, escalate to the user with unresolved findings, evidence, and a decision request.

Do not pad rounds with Optional/Nit churn.

## Report template

```markdown
# Review: <slug> (<base>..<head>)

Verdict: APPROVE | APPROVE WITH NOTES | BLOCK
Commit: <full head commit sha>
Base: <full base commit sha>
Reviewer: <fresh-context helper | same-context read-only pass>
Spec: docs/specs/<slug>.md

## Critical
- ...

## Required
- ...

## Optional
- ...

## Nit
- ...

## Covered
- Spec compliance: ...
- Standards/simplicity: ...
- Tests/verification: ...
- Security quick pass: ...

## Gaps
- Files not reviewed / checks not run / missing context
```

`Commit` is the full head SHA and `Base` is the full base SHA; never record only branch names or short placeholders. `pure-ship` rejects a report whose `Commit` is missing or differs from the release commit.
