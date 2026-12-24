# Pure Skills tests

These tests are pressure scenarios for validating skills. They follow a red → green → refactor loop:

1. **RED:** run the scenario in a fresh session *without* the skill. Record what the agent does and any rationalizations it uses.
2. **GREEN:** run the same scenario *with* the skill installed. It should comply with the gates.
3. **REFACTOR:** when a new rationalization appears, tighten the skill and re-test.

Run each scenario at least twice; single samples can be noise.

## Scenarios

See `scenarios.md` for the full prompt list (routing, greenfield build, verification, debugging, review, security, shipping, maintenance, authoring).

## Fixture

`fixtures/buggy-calc/` is a tiny Node.js project with a failing test. Use it to test `pure-debug`, `pure-build`, and `pure-verify`:

```bash
cd tests/fixtures/buggy-calc
node --test
```

Baseline failure: `add(2, 2)` returns `5`, while the test expects `4`.
