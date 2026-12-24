# GitHub Actions adapter (optional)

These are patterns for turning Pure Skills gates into CI automation. Keep AI review jobs read-only and separate from deployment jobs.

## 1. Install skills in CI

```yaml
- uses: actions/checkout@v4
- uses: actions/setup-node@v4
  with:
    node-version: "22"
- run: npx skills install --frozen-lockfile
```

Commit `skills-lock.json` and the installed skill location expected by your agent runner.

## 2. PR review or security diff gate

```yaml
name: pure-review-gate
on: pull_request
permissions:
  contents: read
jobs:
  review:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: actions/setup-node@v4
        with:
          node-version: "22"
      - run: npx skills install --frozen-lockfile
      # Replace with your agent CLI invocation. It must load pure-review
      # and write .pure/runs/<spec-slug>/review.md, failing the job on BLOCK.
      - run: <your-agent-cli> "Use the pure-review skill to review ${{ github.event.pull_request.base.sha }}..${{ github.sha }} and fail on BLOCK."
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: pure-review-report
          path: .pure/runs/
```

For security:

- Use `pure-secure` diff mode against the merge base.
- Read `docs/SECURITY.md` from the base commit (the skill requires this).
- Fail closed on malformed output or missing report files.
- Use read-only job permissions; post PR comments from a separate job with minimal `pull-requests: write`.
- Keep detailed findings private/artifacts, not public logs, if they contain exploit details.

## 3. Scheduled maintenance

Use a `schedule` trigger to run a bounded `pure-maintain` playbook (for example weekly flaky-test or dependency playbooks) and open a PR only after verification. Do not auto-merge high-risk changes.

## 4. Human approval

Production deployment remains behind an environment protection rule / explicit human approval. `pure-ship` records the git SHA and go/no-go; CI should never deploy automatically on an unreviewed agent decision.
