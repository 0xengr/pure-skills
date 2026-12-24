# Generic / other harnesses

Any Agent Skills–compatible agent can install from `skills/` with the `skills` CLI. Core skills use only read/write/shell capabilities and plain-file artifacts.

For workspace instructions, copy the snippet in `AGENTS.md` into the instruction file your harness reads (for example `AGENTS.md`, `CLAUDE.md`, or a project-rules file).

If the harness has no scheduler, run `pure-maintain` prompts manually or via external cron/CI. If it has no fresh-context helpers, use the documented read-only second-pass fallback and record that verification was same-context.
