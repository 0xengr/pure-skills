# TDD loop for a slice

## Red

1. Choose the smallest observable behavior from the slice acceptance criteria.
2. Write a test through the public interface (API, CLI, component, function contract).
3. Run only that test with the project's test command.
4. Confirm it fails for the expected reason (assertion mismatch, missing behavior), not a syntax/import/setup error.
5. If it passes immediately, the test does not prove new behavior — fix the test or verify behavior already exists.

## Green

1. Write the minimum production code to make that test pass.
2. Run the targeted test.
3. Run related tests, then the full suite plus typecheck/lint/build required by the plan.
4. If any check fails, fix it before continuing.

## Refactor

1. Improve names/structure only while all checks stay green.
2. Do not change behavior or add scope.
3. Keep refactors inside the slice; unrelated cleanup is out of scope.

## Test quality

- Assert on behavior/output, not private implementation details.
- One logical behavior per test; clear arrange/act/assert.
- Use fakes/stubs at system boundaries (network, filesystem, clock, third-party service).
- Avoid tautologies (asserting a function returns what it was coded to return with no meaningful oracle).
- Include edge cases named in acceptance criteria and one failure/error path where relevant.

## Evidence

After the slice, append a `## Slice build evidence — <slice>` section to `.pure/runs/<spec-slug>/evidence.md` (same run folder as the spec lifecycle) with:

- tests added and the command/output showing they failed before the fix,
- final full-suite/typecheck/lint/build output,
- commit SHA if committed.

Never overwrite earlier entries or `pure-verify`-owned sections. If the file does not exist, create it starting with `Verdict: Not verified` and `Commit: <full sha or working tree>`; only `pure-verify` updates the overall verdict after fresh verification. If verification fails after a slice was marked `done`, set the slice back to `Status: in-progress` and untick acceptance criteria that no longer pass.
