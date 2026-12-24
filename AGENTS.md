# AGENTS.md — maintaining Pure Skills

This file is for agents working **on the Pure Skills repository itself**. For installing Pure Skills into another project, use [`docs/agent-setup.md`](docs/agent-setup.md) instead.

## What this repository is

Pure Skills is a portable, Agent Skills–spec-compliant SDLC skill suite. Each skill is a self-contained folder under `skills/<id>/` with a `SKILL.md` and optional `references/`. The `skills` CLI (skills.sh) installs each folder individually into any compatible coding agent.

## Layout

```text
skills/pure-*/               # 11 canonical skills (edit here)
  SKILL.md                   # required workflow + frontmatter
  references/                # optional detail loaded on demand
adapters/                    # optional harness-specific wrappers, never required
  commands/                  # tiny slash-command prompts (mirror the 11 skills)
  opencode/                  # example subagents + permissions
  claude-code/, codex/, generic/, github-actions/
docs/                        # design, portability, authoring, agent setup guide
assets/                      # workflow diagram sources + rendered PNGs
scripts/validate-skills.mjs  # structural validation (run after any change)
tests/                       # pressure-test scenarios + buggy-calc fixture
skills.sh.json               # skills.sh repo page groupings
AGENTS.md                    # this file
NOTICE.md                    # attribution for source inspiration
```

## Commands

```bash
# Required validation after any change
node scripts/validate-skills.mjs

# Verify the skills CLI discovers all 11 skills
npx -y skills@latest add . --list

# Optional install smoke test (use a temp dir; do not install into this repo)
mkdir -p /tmp/pure-skills-test && cd /tmp/pure-skills-test
npx -y skills@latest add <absolute-path-to-this-repo> -a opencode -y --copy
npx -y skills@latest list

# Fixture used for pure-debug/verify scenarios (expected to fail baseline)
cd tests/fixtures/buggy-calc && node --test

# Re-render workflow diagrams when assets/*.svg change
magick -background '#FBF7EF' -density 144 assets/pure-skills-pipeline.svg assets/pure-skills-pipeline.png
magick -background '#FBF7EF' -density 144 assets/pure-skills-workflow.svg assets/pure-skills-workflow.png

# Rebuild the animated explorer preview after capturing frames from docs/workflow.html
magick -delay 110 -loop 0 frames/*.png -resize 1000x -colors 128 -layers Optimize assets/pure-skills-explorer.gif
```

## Non-negotiable repository rules

- Keep the skill set at these 11 IDs: `pure-flow`, `pure-grill`, `pure-plan`, `pure-build`, `pure-debug`, `pure-verify`, `pure-review`, `pure-secure`, `pure-ship`, `pure-maintain`, `pure-forge`.
- Frontmatter: `name` equals folder name (lowercase/digits/hyphens, ≤64 chars); `description` starts with `Use when`, is ≤1024 chars, and includes trigger keywords. Do not add experimental `allowed-tools`.
- `SKILL.md` must stay under 500 lines (ideally ≤250); move detail to that skill's own `references/`. Reference files one level deep.
- Every skill folder must be **self-contained**. Never link outside the skill folder or reference sibling skill files. Refer to other skills by ID only.
- No harness-specific tool names as requirements in main skill bodies. Describe capabilities and give an explicit fallback when the capability is absent.
- Skills use plain-file artifacts: durable docs in `docs/`, ephemeral run evidence in `.pure/runs/<id>/`.
- Never weaken or skip security/approval rules in skills: ask before destructive, irreversible, externally visible, or costly actions; never print secrets; never probe production.
- Attribution: `LICENSE` and `NOTICE.md` must remain intact. If adapting text or scripts from another project, add its notice to `NOTICE.md` and keep MIT notices.
- If you rename a skill, update every reference: `skills.sh.json`, `scripts/validate-skills.mjs`, `README.md`, `docs/`, `tests/scenarios.md`, `skills/pure-flow/` routing, `adapters/commands/`, and other skills that name it.
- Keep the workflow diagrams in sync when workflow stages change: edit `assets/pure-skills-workflow.svg` and `assets/pure-skills-pipeline.svg`, regenerate their PNGs, and reference the PNGs in `README.md`.
- Keep `docs/workflow.html` in sync with skill names, gates, and paths; it is the interactive workflow explorer. Test it in a browser or headless browser after changes.
- Refresh `assets/pure-skills-explorer.gif` (animated preview shown at the top of `README.md`) when the explorer UI changes.
- Keep `docs/agent-setup.md` accurate: it is the guide other agents follow to install this suite, so commands and agent IDs must match the current `skills` CLI.

## Editing workflow

1. Read the affected `SKILL.md`, its references, `docs/authoring.md`, and `pure-forge` if changing guidance.
2. Make the smallest change consistent with existing skill style.
3. For behavioral/discipline changes, add or update a scenario in `tests/scenarios.md`; run the baseline scenario without the skill, then with the skill, and record the result.
4. Run `node scripts/validate-skills.mjs` and `npx -y skills@latest add . --list`; both must pass.
5. Update `README.md`, `docs/`, `skills.sh.json`, or adapters when user-facing behavior, names, or counts change.
6. Report what changed and the verification output. Do not claim tests or validation passed without running them.

## Security and secrets

- No real secrets, tokens, internal URLs, or user data in docs, fixtures, tests, or examples.
- Do not package required runtime scripts that need network access or credentials.
- Keep the fixture minimal and safe to run offline.
