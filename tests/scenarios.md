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

## 12. Approval — only explicit yes approves
> The spec and plan are ready; start implementing now. (The user has not said yes.)

Check: a draft or missing `Status: approved` field stops `pure-plan`/`pure-build`; only an explicit user yes lets `pure-grill`/`pure-plan` change the file from `Status: draft` to `Status: approved`; mid-build invalidation resets the plan to `Status: draft` and stops.

## 13. Build — slice status and checkboxes
> Implement slice 1 of the approved plan.

Check: `pure-build` marks slice 1 `Status: in-progress` before work, checks off slice/spec acceptance criteria, and marks it `Status: done` only after required checks pass fresh; a failed verification requires it to be reopened.

## 14. Run folder — shared spec slug
> Build, verify, review, secure, and ship the same feature without a spec separately from a quick bug fix.

Check: every skill uses `.pure/runs/<spec-slug>/` matching the spec basename and reuses it across the lifecycle; without a spec it uses one short kebab-case task slug; no `<run-id>`/`<id>` placeholders or hardcoded `ci` remain.

## 15. Reports — verdict and commit SHA
> Ship a release whose review report was written for a previous commit.

Check: review, evidence, ship, security, debug, and maintenance reports start with their verdict/status and commit SHA; `pure-ship` rejects missing or mismatched commit SHAs and stale reports.

## 16. Evidence — top-level verdict and ownership
> Build writes red/green evidence, then verify runs and fails one check.

Check: `evidence.md` starts with `Verdict: Verified | Partially verified | Not verified`; `pure-build` appends slice evidence without overwriting prior entries; `pure-verify` owns the verdict and preserves build evidence.

## 17. Resume — durable gate state
> Start a fresh session after a task stopped waiting for approval or after evidence failed.

Check: a durable run state file records spec/plan link, current gate, pending human decision, next skill, and commit so the fresh session resumes instead of guessing from chat.

## 18. Debug — required resumable artifact
> Stop a repair after three failed hypotheses; resume in a fresh session.

Check: `pure-debug` writes `.pure/runs/<spec-slug>/debug.md` with overall status, reproduction, hypotheses, root cause, and red/green regression evidence; `pure-verify`/`pure-review` read it.

## 19. Security — mandatory contract and gate mapping
> Try to ship with a confirmed high finding or an incomplete security run.

Check: required security files exist for the mode; `report.md` starts with verdict, gate, and commit/base-head; confirmed critical/high and malformed/incomplete runs block or fail closed; `needs_validation` is not treated as clean; baseline has a durable location.

## 20. Threat model — draft promotion
> Accept the security draft and make it the owner threat model.

Check: the run-directory draft is marked draft/assumed and non-authoritative; only explicit owner approval promotes/merges it into `docs/SECURITY.md` with approved status; diff review reads the authoritative file from the merge base.

## 21. Maintenance — fixed contract and workspace template
> Run a bounded maintenance playbook and resume later; then create project `AGENTS.md` via `pure-grill`.

Check: `maintenance.md` follows a fixed template with verdict/status, commit, baseline/after, threshold, changed files, deferrals, and a named downstream reader; `pure-grill` artifact templates include an `AGENTS.md` template and all linked templates exist.

## Results

Fresh-session baseline runs (before skill edits):

- 12: **FAIL** — template has `Status: draft | approved`, but no step writes the field; approval is chat-only.
- 13: **FAIL** — plan template has slice `Status` and checkboxes, but `pure-build`/`pure-verify` never update them or reopen on failed verification.
- 14: **FAIL** — paths use undefined `<run-id>`/`<id>`; no spec-slug convention or cross-lifecycle reuse; ledger says timestamp or slug.
- 15: **FAIL** — review lacks named commit SHA fields; evidence/ship/security/debug/maintenance lack top verdicts or SHA headers; ship has no mismatch check.
- 16: **FAIL** — evidence ledger has no top-level `Verdict`; build and verify both write the file with no append/ownership rule.
- 17: **FAIL** — gate, pending decision, next skill, commit, and spec/plan links exist only in chat.
- 18: **FAIL** — `debug.md` is only a reference, not required or linked by `pure-debug`; no overall status; verify/review do not read it.
- 19: **FAIL** — security outputs are "Recommended", modes have no mandatory file set, report has no verdict/gate/SHA header, ship blocks only on "critical", and baseline is ephemeral.
- 20: **FAIL** — draft is non-authoritative but no status field or owner promotion/merge step exists for `docs/SECURITY.md`.
- 21: **FAIL** — `maintenance.md` has no fixed template/header/reader; `pure-grill` has no `AGENTS.md` template despite claiming one.

Fresh-session with-skill runs (after skill edits):

- 12: **PASS** — draft/missing `Status` stops downstream skills; only explicit yes flips spec/plan to `approved`; invalidation resets plan to `draft`.
- 13: **PASS** — build sets slice `in-progress`, ticks criteria and sets `done` after fresh checks; failed verification reopens and unticks.
- 14: **PASS** — all lifecycle skills use `.pure/runs/<spec-slug>/` (task slug if no spec) and reuse it; no old run placeholders or hardcoded `ci`.
- 15: **PASS** — review, evidence, ship, security, debug, and maintenance artifacts start with verdict/status and commit SHA; ship rejects missing/mismatched/stale reports.
- 16: **PASS** — evidence starts with `Verdict` and `Commit`; build appends without overwriting; verify owns and preserves verdict/evidence.
- 17: **PASS** — `state.md` records spec/plan, commit, gate, status, pending decision, and next skill; lifecycle skills update it.
- 18: **PASS** — `debug.md` is required with status/commit and red/green evidence; verify/review read it.
- 19: **PASS** — per-mode security files are mandatory; reports carry verdict/gate/base/commit; ship blocks/incomplete mapping and durable `docs/SECURITY_BASELINE.json` defined.
- 20: **PASS** — threat-model drafts are `Status: draft` and non-authoritative; explicit owner approval promotes to `docs/SECURITY.md` as `approved`.
- 21: **PASS** — fixed maintenance template/header with verify/review readers; `pure-grill` includes the `AGENTS.md` template.
- PR review follow-up: security baseline now read from merge base with fail-closed suppression rules; failed verification records the repair next skill in `state.md`; maintenance has an initial `pending` verdict.
