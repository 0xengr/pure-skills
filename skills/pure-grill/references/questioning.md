# Questioning technique

## Facts vs decisions

- **Fact:** discoverable by reading code, docs, config, history, tests, or running a safe read-only command. Find it yourself.
- **Decision:** a preference, priority, tradeoff, constraint, or approval only the human can make. Ask it.

If a question contains a discoverable fact, investigate first.

## Frontier rounds

Treat open unknowns as a dependency tree. A question is on the **frontier** only when its prerequisites are settled.

1. List decisions needed for the spec.
2. Ask only the current frontier — usually one question at a time.
3. After each answer, update the tree; add newly unblocked questions and discard resolved facts.
4. Stop when the frontier is empty and the user confirms shared understanding.

Each question should:

- Be short and concrete.
- Include a recommended answer with one-line reasoning.
- Say what it unlocks, when not obvious.
- Avoid jargon the user has not used.

Example:

```text
Question: Who can publish public links?
Recommended: Only authenticated workspace members, because the repo's auth model has no anonymous writes.
Why it matters: determines the authz rule and abuse controls in the spec.
```

## Products vs implementation

Prefer product/outcome questions first; implementation choices only when they change behavior, cost, risk, or operability. For technical choices, offer two or three viable options with a recommendation.

## Stopping

Stop questioning when:

- Every acceptance criterion can be tested.
- Non-goals, constraints, and risks are recorded.
- Remaining unknown is explicitly marked non-blocking and assigned as an assumption.

Do not loop for perfection. Do not re-ask answered questions.
