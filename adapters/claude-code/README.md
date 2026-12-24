# Claude Code adapter (optional)

Install skills for Claude Code:

```bash
npx skills add <owner>/pure-skills -a claude-code
# or globally
npx skills add <owner>/pure-skills -g -a claude-code
```

The `skills` CLI installs under `.claude/skills/` (project) or `~/.claude/skills/` (global).

## Optional slash commands

If you want thin `/pure-*` wrappers, copy the command files into `.claude/commands/`:

```bash
mkdir -p .claude/commands
cp adapters/commands/*.md .claude/commands/
```

The commands only prompt the model to load the named skill; the skill itself does the work.

## Optional reviewer subagent

You can register a read-only subagent that follows the `pure-review` skill. Keep it denied write capabilities and give it only the diff/spec context it needs. The exact subagent schema differs across Claude Code versions; use your installed docs if defining one.

## AGENTS.md / CLAUDE.md

Pure Skills works with project instructions. Copy the relevant snippet from `../generic/AGENTS.md` into `AGENTS.md` or `CLAUDE.md`.
