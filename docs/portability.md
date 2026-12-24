# Portability rules

Pure Skills targets the open Agent Skills format and works in any harness that can read installed skill folders and operate on a repository.

## Canonical skill rules

- `SKILL.md` is the only required file. Required frontmatter is `name` and `description`.
- `name` must match the folder, use lowercase letters/digits/hyphens, and be ≤64 characters.
- `description` is ≤1024 characters and states what the skill does and when to use it.
- Keep main instructions ≤500 lines; put detailed checklists/schemas in `references/` one level deep.
- Do not set experimental frontmatter such as `allowed-tools`.
- Never rely on a specific product's tool names in main skill bodies. Describe capabilities instead:
  - "ask the user one question at a time"
  - "use a fresh-context reviewer if your environment supports one"
  - "run the repository's test command"
- No relative links outside the skill folder. No cross-skill file paths.
- Scripts are optional, transparent, dependency-free, and never required for the core workflow.
- Missing capabilities trigger an explicit, honest fallback.

## Capability fallback contract

| Optional capability | With capability | Without capability |
|---|---|---|
| Fresh context | Independent reviewer/verifier | Second pass reading only the artifact/diff, labeled weaker |
| Parallel helpers | Parallel independent slices/reviews | Sequential work; do not parallelize shared state |
| Browser/simulator/container | End-to-end runtime verification | Run available tests/build; mark runtime checks unperformed |
| Scheduler | Recurring maintenance runs | Manual invocation or external cron/CI |
| Permission system | Allow/ask/deny rules | Skill-level approval boundary before risky actions |

## Installation paths

The `skills` CLI installs each skill folder into the target agent's skill directory (for example `.agents/skills/`, `.claude/skills/`, `.opencode/skills/`). Core skills never depend on where they are installed.
