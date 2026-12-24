# Routing rules

## New build (empty or near-empty directory)

1. `pure-grill`
   - Inspect directory, choose stack with the user, write `docs/PRODUCT.md`, `docs/DESIGN.md`, `docs/SECURITY.md`, `docs/QUALITY.md`, `AGENTS.md`.
   - Write `docs/specs/<slug>.md`; get explicit approval.
2. `pure-plan`
   - First slice is the walking skeleton; then vertical feature slices. Get approval.
3. `pure-build`
   - Build slice by slice with failing tests first. First slice creates runnable skeleton + CI + test harness.
4. `pure-verify` → `pure-review` → `pure-secure` (diff or audit) → `pure-ship`.

Quick tiny prototypes still need explicit user permission if skipping tests; record the exception.

## Existing repository change

1. `pure-grill` (recon first, then delta spec)
   - Read instructions, docs, CI, tests, package manifests, constraints, threat model.
   - Ask only decisions; capture compatibility and migration notes.
2. `pure-plan` (slices with acceptance/verification)
3. `pure-build` (test-first; preserve baseline)
4. `pure-verify`
5. `pure-review`; run `pure-secure` diff mode for auth, input, data, dependency, config, or network changes.
6. `pure-ship` if releasing.

## Repair

1. `pure-debug` produces reproduction + root cause + regression test + fix.
2. `pure-verify`
3. `pure-review` for non-trivial fixes.

## Review, security, ship only

- `pure-review` needs a fixed base and head; ask for them if unclear.
- `pure-secure` chooses `threat-model`, `diff`, `audit`, or `verify-findings`; reads threat model from the merge base for diffs.
- `pure-ship` requires verification evidence and a human go/no-go.

## Gate failure

- Failed intent gate → back to `pure-grill`.
- Flaky/missing reproduction → back to `pure-debug`.
- Failed verification → fix with `pure-build`/`pure-debug`, then re-run `pure-verify`.
- Critical/Required review finding → fix with tests, scoped re-review.
- Confirmed security blocker → remediation handoff in `pure-secure`, then re-check.
- Missing rollback/observability → `pure-ship` returns NO-GO until supplied or risk explicitly accepted.
