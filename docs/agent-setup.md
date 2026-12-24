# Agent setup guide

You are an AI coding agent. Follow this guide to install Pure Skills for the user in their current project. Work in the user's project directory, not inside a temporary clone of this repository.

User prompt to start:

> Read the Pure Skills agent setup guide (`docs/agent-setup.md` in the Pure Skills repo) and set up Pure Skills for this project.

If you fetched this from GitHub, use the raw or repository URL as the source. Ask the user before making global/user-wide changes.

## 1. Determine the source

- You are reading this file online at `https://github.com/<owner>/pure-skills/...` → source is `<owner>/pure-skills` (for this published repository: `0xengr/pure-skills`).
- The user cloned this repository locally → source is the absolute path to that clone.
- Source can be any valid `skills` CLI source (GitHub shorthand, URL, or local path).

Do **not** install into the Pure Skills source repository itself. Install into the user's project.

## 2. Identify the target harness and scope

- Determine which coding harness you are running as (for example `opencode`, `claude-code`, `codex`, `cursor`, `github-copilot`, `gemini-cli`, `windsurf`, `cline`, `amp`, `goose`). The `skills` CLI supports many more; if unsure, ask the user which harness to target, or inspect `docs/agents.md` at https://github.com/vercel-labs/skills.
- Default to **project** installation in the current working directory. Use global installation (`-g`) only if the user explicitly asks.
- Never install to unrelated agents or directories without permission.

## 3. Check prerequisites

Run `node --version`. The latest `skills` CLI requires Node.js ≥ 22.20.

- If Node is missing or older, tell the user and ask whether to install/upgrade Node, or use the manual fallback in step 7. Do not silently change their system.
- If network/package access is blocked, use the manual fallback.

## 4. Install

From the user's project root:

```bash
npx -y skills@latest add <source> -a <agent-id> -y
```

- Replace `<source>` with the repository (e.g. `owner/pure-skills`) or the local clone path.
- Replace `<agent-id>` with the harness identifier, e.g. `opencode`, `claude-code`, `codex`, `cursor`. Multiple agents: repeat `-a`.
- If symlinks are unavailable or the install fails on symlinks, add `--copy`.
- Do not pass `--bypass-audit`.
- Optional: pin a tag if the user asks for a fixed version (`<source>@v0.1.0`), then commit `skills-lock.json`.

The CLI installs skills into the harness's project skill directory (often `.agents/skills/` or `.claude/skills/` depending on target) and creates/updates `skills-lock.json`.

## 5. Verify

1. Run `npx -y skills@latest list` (add `-g` if global was used) and confirm all 11 skills appear:
   `pure-flow`, `pure-grill`, `pure-plan`, `pure-build`, `pure-debug`, `pure-verify`, `pure-review`, `pure-secure`, `pure-ship`, `pure-maintain`, `pure-forge`.
2. Check the installed skill directory contains `pure-grill/SKILL.md` (or the path the CLI reports) and that its referenced files were copied.
3. Confirm `skills-lock.json` exists for project installs and references 11 skills.

## 6. Add workspace instructions (optional)

Ask the user before editing their repository instructions. If they agree:

- Read this repository's `adapters/generic/AGENTS.md`.
- Merge its rules into the user's existing `AGENTS.md` / `CLAUDE.md` without overwriting unrelated content.
- Fill in the real project commands if they are already discoverable.

Do not copy the Pure Skills maintainer `AGENTS.md`; it is for this repository only.

## 7. Manual fallback (if CLI cannot run)

Only if Node/network is unavailable:

- Copy the `skills/pure-*` folders into the harness's project skills directory. Common universal location: `.agents/skills/`; Claude Code: `.claude/skills/`; use the user's harness docs if different.
- Verify all 11 folders contain `SKILL.md` plus their `references/`.
- Tell the user the manual fallback was used and `skills-lock.json`/updates via the CLI are unavailable.

## 8. Report back

Report concisely:

- Source, agent target, and scope (project/global).
- Number and list of installed skills and installation path.
- Verification result (`skills list` confirms 11 skills) and whether lockfile was created.
- How to invoke:
  - Natural language: "Use pure-grill to help me start this project."
  - Or "Build me X" so `pure-flow` routes the task.
  - Optional slash commands only if the user copied `adapters/commands/` into their harness command directory.

Example final message:

```text
Installed Pure Skills (11 skills) into this project for opencode at .agents/skills/.
Verified with `skills list`; skills-lock.json created.
Start with: "Use pure-flow to build <task>" or "Use pure-grill to clarify a new project."
```
