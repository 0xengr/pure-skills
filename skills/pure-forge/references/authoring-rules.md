# Authoring rules

## Frontmatter

```yaml
---
name: kebab-case-name
description: Use when ... <specific triggers and symptoms>. <what it helps do>.
license: MIT
compatibility: Works in any Agent Skills-compatible harness. Optional ...; fallback ...
metadata:
  author: pure-skills
  version: "0.1.0"
---
```

- `name`: 1–64 chars, lowercase a–z/0–9/hyphens, no leading/trailing/double hyphens, equals folder name.
- `description`: 1–1024 chars, third person, starts with "Use when...", includes likely keywords/symptoms; avoid step-by-step summary.
- Do not use experimental `allowed-tools` as a dependency.

## Size and progressive disclosure

- Target ≤250 lines for workflow skills; hard cap 500 lines / ~5,000 tokens.
- Put large tables/schemas/checklists in `references/<topic>.md`; reference one level deep.
- Do not duplicate the same rule across files; single source of truth.
- One excellent example beats many; avoid multi-language dilution.

## Self-containment

Each installed skill folder is copied on its own. Never reference sibling skill files. Refer to other skills by ID only. Shared templates needed at runtime must live inside the skill folder.

## Capability language

Avoid product-specific tool names in main instructions. Use capability + fallback:

- "Ask the user one question at a time. If the interface supports grouped questions, still keep decisions separate."
- "If a fresh-context reviewer is available, delegate; otherwise do a read-only pass from the diff/spec and label it weaker."
- "Run the project's test command found in manifests/CI; do not guess a runner."

## Failure-matched forms

| Baseline failure | Use | Avoid |
|---|---|---|
| Skips a rule under pressure | Explicit prohibition + rationalization table + red flags | Soft "prefer/consider" |
| Output shape wrong | Positive recipe listing required parts in order | Prohibition lists |
| Missing field in output | Structural template with required slot | Reminder paragraph |
| Conditional behavior | Observable `if <condition> then ...` | Unconditional rule + vague exemption |

## Voice

- Direct, concise, imperative.
- Explain why a gate exists when it is not obvious.
- No narrative stories, filler, or motivational fluff.
- Prefer checkable rules ("run X and read exit code") over vague quality words.
