---
name: pure-debug
description: Use when a bug, crash, failing test, flaky behavior, or performance regression occurs and the cause is not proven. Requires a red-capable reproduction, minimization, evidence-backed root cause, and a regression test before applying a fix.
license: MIT
compatibility: Works in any Agent Skills-compatible harness. Optional fresh-context helpers and containers improve isolation; inline reproduction and testing remain required.
metadata:
  author: pure-skills
  version: "0.1.0"
---

# Pure Debug — reproduce, minimize, prove, then fix

## Core principle

**No fix without reproduction and root cause first.** Stop the line: do not stack speculative changes. A fix is only valid when the exact symptom is reproduced, the cause is evidenced, and a regression test fails before and passes after.

## Step 1 — define the symptom

Run folder: `.pure/runs/<spec-slug>/`, where `<spec-slug>` is the spec basename or a short kebab-case task slug when there is no spec. Reuse it across the lifecycle. Create/update `debug.md` using [hypothesis loop](references/hypothesis-loop.md) with `Status: investigating` and `Commit` (full SHA or working tree), and update `state.md` (`Spec`, `Plan`, `Commit`, `Gate: debug`, `Status`, `Pending decision`, `Next skill: pure-verify`).

Capture the exact failure:

- command/request/input that triggers it,
- expected vs actual behavior,
- environment (OS, runtime versions, branch/commit, relevant config names),
- error text/logs/trace, with secrets redacted.

If the report is vague, inspect repo evidence before asking. Ask only for facts you cannot obtain yourself (production logs, user data, access).

## Step 2 — build a tight feedback loop

Find ONE command that:

- fails on the exact reported symptom,
- is deterministic (or a reliable enough loop for flaky bugs),
- runs fast enough to iterate,
- is runnable by the agent without unsafe production access.

If no such loop exists, stop and ask for access/artifacts/sample input. Do not theorize a fix without a failing loop. For flaky bugs, loop repeatedly and capture a failure log before changing code.

## Step 3 — reproduce and minimize

1. Run the loop; observe the failure yourself.
2. Reduce inputs/environment/steps until every remaining element is load-bearing.
3. Save the minimal reproduction command/case for the user and tests.
4. Never include real secrets or user data in the saved repro.

## Step 4 — find root cause

1. Read the actual error and stack/logs carefully.
2. Inspect recent changes (`git diff/log`) and compare with a working case/version.
3. Trace data and control flow across component boundaries, logging at boundaries rather than guessing.
4. List 3–5 falsifiable hypotheses with a predicted observation for each in `debug.md`.
5. Test one variable at a time; record what each experiment showed.
6. Stop when evidence shows the cause of the observed failure — not merely a contributing factor.

**Three-strike rule:** if three hypotheses or fix attempts fail, set `debug.md` to `Status: blocked`, update `state.md` to `Status: blocked` with the needed owner input, stop, summarize evidence, list what was ruled out, and ask the user to challenge assumptions, check environment/access, or revisit architecture. Do not keep guessing.

## Step 5 — fix with a regression test

1. Add a regression test that fails for the exact bug before the fix (observe red) and record it in `debug.md`.
2. Make the smallest change that addresses the root cause.
3. Run the regression test, related tests, and the full required suite (typecheck/lint/build); record the green result in `debug.md`.
4. Remove temporary instrumentation; keep logs/guards only if they are intentional and safe.
5. Set `debug.md` to `Status: fixed` and run `pure-verify`. If verification fails, set it back to `Status: investigating` and continue; keep the commit SHA current.

If blocked without a root cause, set `Status: blocked` and report in `debug.md` and chat: reproduction status, experiments run, evidence, ruled-out causes, needed access/artifact. Never present a speculative patch as verified.

## Rationalization table

| Excuse | Counter |
|---|---|
| "I know the bug; I'll just patch it." | Reproduce first; show the failing loop before editing. |
| "Tests are hard to reproduce; a quick fix is faster." | A repro is the only proof. If truly blocked, report the blocker. |
| "Let me change these three things together." | One variable at a time; otherwise evidence is lost. |
| "The flake went away." | Flaky bugs need repeated loop evidence or explicit uncertainty. |
| "Adding logs permanently is fine." | Clean instrumentation unless intentionally kept and safe. |

## Red flags

- Editing production code before observing a failure.
- Fixing a different failure than the reported symptom.
- "Should fix it" with no after-fix run.
- Ignoring a failing related test.
- More than three speculative fixes with no new evidence.

## Handoff

After green, ensure `.pure/runs/<spec-slug>/debug.md` records `Status: fixed`, `Commit`, reproduction, root cause, and red/green regression evidence, update `state.md` (`Next skill: pure-verify`), and run `pure-verify`. `pure-verify` and `pure-review` read `debug.md` as input. If the fix changes public behavior, include docs/spec update notes.
