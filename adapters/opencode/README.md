# OpenCode adapter (optional)

Install the skills using the `skills` CLI and select OpenCode:

```bash
npx skills add <owner>/pure-skills -a opencode
# or install globally
npx skills add <owner>/pure-skills -g -a opencode
```

## Optional slash commands

Copy any files from [`../commands/`](../commands/) into `.opencode/commands/`:

```bash
mkdir -p .opencode/commands
cp adapters/commands/*.md .opencode/commands/
```

## Optional read-only reviewers

Copy `.opencode/agents/` examples into your project or global agents directory:

```bash
mkdir -p .opencode/agents
cp adapters/opencode/agents/*.md .opencode/agents/
```

- `reviewer` — read-only independent diff reviewer.
- `security-verifier` — read-only security finding verifier.

They use `mode: subagent` and deny edits. Adjust shell rules to your workflow; the examples allow read-only git commands and ask for other shell use.

## Permissions example

See `permissions.example.jsonc`. Merge the `permissions` rules you want into `opencode.jsonc`; do not paste example rules blindly over an existing config. At minimum, keep destructive, deploy, and secret-related actions at `ask` or `deny` and allow routine test/read commands.

## Automations (optional)

For recurring maintenance, ask OpenCode in a session to create an automation with a prompt such as:

```text
Use the pure-maintain skill to run the flaky-tests playbook weekly on this repository.
Baseline from CI failures, fix root causes, write evidence to .pure/runs/<spec-slug>/maintenance.md,
and do not deploy or auto-merge. Report no-op when tests are already stable.
```

Automations run through the local OpenCode service; a machine or self-hosted server must be running for scheduled triggers.

## AGENTS.md

See [`../generic/AGENTS.md`](../generic/AGENTS.md) for a portable workspace-instructions snippet.
