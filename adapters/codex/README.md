# Codex adapter (optional)

Install skills for Codex via the `skills` CLI:

```bash
npx skills add <owner>/pure-skills -a codex
```

The skills are discovered from the directory selected by the CLI (for example `.agents/skills/` or the Codex-specific skills path shown by `npx skills add ... --list`).

There are no required Codex-specific files in this repository. If you want consistent behavior across sessions, add the workspace snippet from `../generic/AGENTS.md` to `AGENTS.md`.

Skills can be invoked by describing the task ("use pure-debug to find the root cause of this failing test") or through whatever skill invocation mechanism your Codex version provides. Avoid assuming a specific slash-command feature.
