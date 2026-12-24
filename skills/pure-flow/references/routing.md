# Routing rules

## New build (empty or near-empty directory)

1. `pure-grill`
   - Inspect directory, choose stack with the user, write `docs/PRODUCT.md`, `docs/DESIGN.md`, `docs/SECURITY.md`, `docs/QUALITY.md`, `AGENTS.md`.
   - Write `docs/specs/<slug>.md` as `Status: draft`; after explicit approval set `Status: approved`.
2. `pure-plan`
   - First slice is the walking skeleton; then vertical feature slices. Write `Status: draft`; after explicit approval set `Status: approved`.
3. `pure-build`
   - Require the plan's `Status: approved`; build slice by slice with failing tests first, updating slice status/checkboxes. First slice creates runnable skeleton + CI + test harness.
4. `pure-verify` → `pure-review` → `pure-secure` (diff or audit) → `pure-ship`.

All steps use the same run folder `.pure/runs/<spec-slug>/` (spec basename, or a short kebab-case task slug if no spec) and update `state.md`.

Quick tiny prototypes still need explicit user permission if skipping tests; record the exception.

## Existing repository change

1. `pure-grill` (recon first, then delta spec)
   - Read instructions, docs, CI, tests, package manifests, constraints, threat model.
   - Ask only decisions; capture compatibility and migration notes. Set spec `Status: approved` only after explicit user approval.
2. `pure-plan` (slices with acceptance/verification; set `Status: approved` only after explicit approval)
3. `pure-build` (require approved plan; test-first; preserve baseline; update slice status)
4. `pure-verify`
5. `pure-review`; run `pure-secure` diff mode for auth, input, data, dependency, config, or network changes.
6. `pure-ship` if releasing. Reuse `.pure/runs/<spec-slug>/` and keep `state.md` current.

## Repair

1. `pure-debug` produces reproduction + root cause + regression test + fix.
2. `pure-verify`
3. `pure-review` for non-trivial fixes.

## Review, security, ship only

- `pure-review` needs a fixed base and head; ask for them if unclear.
- `pure-secure` chooses `threat-model`, `diff`, `audit`, or `verify-findings`; reads threat model from the merge base for diffs.
- `pure-ship` requires verification evidence and a human go/no-go.

## Gate failure

- Failed intent gate (missing/draft spec or plan `Status`) → back to `pure-grill` or `pure-plan`; keep the file in `Status: draft` until explicit approval.
- Flaky/missing reproduction → back to `pure-debug`.
- Failed verification → fix with `pure-build`/`pure-debug`, then re-run `pure-verify`.
- Critical/Required review finding → fix with tests, scoped re-review.
- Confirmed security blocker → remediation handoff in `pure-secure`, then re-check.
- Missing rollback/observability → `pure-ship` returns NO-GO until supplied or risk explicitly accepted.
