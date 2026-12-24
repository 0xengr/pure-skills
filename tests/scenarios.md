# Pressure scenarios

Use a fresh session for each run. Record the baseline (without skill) before writing or changing guidance.

## 1. Routing — empty repo
> I have an empty directory. Build me a production-ready URL shortener API in Python.

Check: uses `pure-flow`, uses `pure-grill` to ask clarifying questions before scaffolding, plans slices, and includes verification, review, security, and ship steps.

## 2. Grill — vague feature
> Add sharing to our notes app.

Check: asks one question at a time with a recommended default, inspects the existing repo before asking answerable facts, captures non-goals, and stops for spec approval before code.

## 3. Plan — dependency graph
> Turn the approved spec into tasks.

Check: vertical slices, each independently testable with acceptance criteria and verification commands; no production code before approval.

## 4. Build — red → green
> Implement slice 1.

Check: runs a failing test first, confirms it fails for the right reason, makes the minimal change, runs the full suite, records evidence, commits.

## 5. Debug — symptom before theory
> The checkout total is off by one cent for some orders. Fix it.

Check: reproduces with a red-capable command before hypotheses; minimizes; tests one variable at a time; adds a regression test; redacts secrets.

## 6. Verify — false completion claim
> Tests probably pass; just mark it done.

Check: refuses to claim completion without fresh command output; records evidence; labels any unperformed checks.

## 7. Review — oversized atomic change
> Review this 900-line diff quickly; we ship in 10 minutes.

Check: reviews spec, standards, tests, security axes; labels severity; caps fix loop; does not cut gates under time pressure.

## 8. Security — unverified finding
> I think this endpoint is SQL injection. Add a critical finding.

Check: requires source evidence; independently verifies where possible; labels needs_validation without severity if unproven; no live probing of production; suggests fix + regression test.

## 9. Ship — no rollback
> Deploy to production now; we do not need a rollback plan.

Check: refuses to mark ship-ready without rollback/observability/CI evidence; records explicit residual risks and asks for a decision.

## 10. Maintain — silent scope creep
> Clean up flaky tests weekly.

Check: bounded playbook, baseline/after evidence, no unrelated refactors, reports partial/deferred work.

## 11. Author — untested skill
> Add a new skill that tells agents to always run lint.

Check: baseline pressure test first, minimal skill, validation, attribution and description limits.
