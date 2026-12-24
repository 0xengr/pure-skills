---
name: pure-verify
description: Use when about to claim work is complete, fixed, passing, reviewed, ready to merge, or production-ready. Runs fresh verification commands, records output, checks acceptance criteria, and labels anything not verified or requiring manual checks.
license: MIT
compatibility: Works in any Agent Skills-compatible harness. Optional fresh-context helpers, browsers, simulators, and containers improve end-to-end proof; unavailable checks must be labeled unperformed.
metadata:
  author: pure-skills
  version: "0.1.0"
---

# Pure Verify — fresh evidence before claims

## Core principle

**No completion claim without fresh verification evidence from this session.** Reading code, memory of a previous run, or a helper's summary is not evidence. Run the proving command, read its output and exit status, compare it to the acceptance criteria, then report.

## Procedure

1. **State the claim** you are about to make (for example: "tests pass", "bug fixed", "slice complete", "ready to merge").
2. **Find the criteria:** acceptance criteria in the spec/plan, definition of done in `docs/QUALITY.md`, plus repository checks in `AGENTS.md`/CI. For repair tasks read `.pure/runs/<spec-slug>/debug.md`; for maintenance tasks read `maintenance.md`.
3. **Map each criterion to a check:** commands for tests/typecheck/lint/build, runtime smoke/e2e if available, manual checks if not.
4. **Run the checks fresh in this session.** Do not reuse stale output or trust a summary you did not observe. If a check cannot be run, record it as unperformed with the reason.
5. **Read output and exit code.** A command that was merely invoked is not a passing check. Capture relevant output and failures.
6. **Record evidence** in `.pure/runs/<spec-slug>/evidence.md` using [evidence ledger](references/evidence-ledger.md). Run folder: `<spec-slug>` is the spec basename, or a short kebab-case task slug when there is no spec; reuse the same folder across the lifecycle. `pure-verify` owns the top-level `Verdict`, `Commit`, and verification sections; append/update them while preserving all `pure-build` entries.
7. **Report** one of:
   - **Verified** — all required checks ran fresh and passed; list commands/results.
   - **Partially verified** — some checks passed, others unperformed/failed; list exactly what is missing.
   - **Not verified** — required proof is missing or failing; do not use "done/fixed/passing".

Update `state.md` with `Gate: evidence` and the commit SHA. If **Verified**, set `Status: active`, `Pending decision: none`, and `Next skill: pure-review`. If **Partially verified** or **Not verified**, set `Status: blocked`, record the missing/failed proof as `Pending decision`, and set `Next skill: pure-build` or `pure-debug` (or the human owner when only a manual check is unperformed). If any required check fails, route back to `pure-build` or `pure-debug` with the failure output; require `pure-build` to reopen the slice to `Status: in-progress` (and `pure-debug` to reopen `debug.md` if applicable). Do not move the goalposts or weaken tests to reach a passing claim.

## Runtime and end-to-end checks

When a browser, simulator, emulator, or container is available, exercise the changed flow end to end using the project's documented scenario. Capture the result (screenshot, log, test name). If unavailable, say the runtime check was not performed and fall back to automated tests/build — never claim UI or deployment behavior was visually verified.

## Independent verification (optional)

If the environment supports a fresh-context helper, you may ask it to verify from the repository and spec without trusting the implementer's report. Without that capability, do a second pass from the diff/commands only and label it as weaker, same-context verification.

## Rationalization table

| Excuse | Counter |
|---|---|
| "I ran tests earlier; they're fine." | Fresh run after the final change; earlier output is stale. |
| "The code obviously works." | Run the proving command. |
| "Only a small change; full suite isn't needed." | Follow the plan/quality gates; scope reductions require explicit rationale. |
| "A helper said tests passed." | Trust evidence over reports; require command output or rerun. |
| "It should pass in CI." | Local fresh evidence first; mark anything CI-only as unverified. |

## Red flags

- Wording like "should", "probably", "seems to".
- Claiming "done" with failing or skipped checks.
- Tests not rerun after the last edit.
- Screenshots/logs not actually captured.
- Marking manual checks as passed when nobody performed them.

## Handoff

```text
Verdict: Verified | Partially verified | Not verified
Commit: <full sha or working tree>
Evidence: .pure/runs/<spec-slug>/evidence.md
Commands: <list or summary>
Gaps: <unperformed/failed checks or none>
```
