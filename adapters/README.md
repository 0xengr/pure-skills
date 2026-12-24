# Optional adapters

Core Pure Skills are plain Agent Skills and work with only the installed `skills/pure-*` folders. Everything here adds convenience for specific harnesses or CI. None of it is required at runtime.

- `commands/` — tiny slash-command prompt wrappers; copy the ones you want into your harness's command directory (for example `.opencode/commands/` or `.claude/commands/`).
- `opencode/` — example OpenCode subagent definitions and permission config.
- `claude-code/` — installation notes and optional command setup.
- `codex/` — installation notes and AGENTS.md usage.
- `generic/` — portable `AGENTS.md` snippet.
- `github-actions/` — CI gate template notes.

The `skills` CLI selects the right skill directory for each agent when you run `npx skills add <owner>/pure-skills`.
