---
name: pure-forge
description: Use when creating, editing, or pressure-testing skills in Pure Skills or any Agent Skills-compatible skill set. Enforces baseline failure testing, portable spec-valid frontmatter, progressive disclosure, capability fallbacks, and attribution.
license: MIT
compatibility: Works in any Agent Skills-compatible harness. Harness-specific scripts are optional; validation and pressure tests can be run manually.
metadata:
  author: pure-skills
  version: "0.1.0"
---

# Pure Forge — authoring skills with evidence

## Core principle

**Writing a skill is TDD for process documentation.** Observe the failure without the skill, write the smallest skill that addresses it, then test again and close loopholes. Untested guidance is untested code.

## Workflow

### 1. Define the trigger and failure

- What user request/symptom should activate the skill? What exact behavior is wrong today?
- Pick a distinct name: lowercase letters/digits/hyphens, ≤64 chars, matches folder, no collision with existing skill names.
- Write the description: starts with "Use when...", includes real user keywords/symptoms, states what + when, ≤1024 chars, third person, no summary of internal steps that lets agents skip the body.

### 2. RED — baseline without the skill

Run a realistic scenario in a fresh session **without** the skill. Include at least one pressure (time, authority, sunk cost, oversized diff, "just ship it"). Record verbatim what the agent does and any rationalizations. If the baseline already behaves correctly, do not write the guidance.

### 3. Choose the form that matches the failure

Read [authoring rules](references/authoring-rules.md):

- Rule violation under pressure → prohibition + rationalization table + red flags.
- Wrong output shape → positive recipe/contract stating exactly what the output contains.
- Omitted required element → structural slot in the template.
- Conditional behavior → conditional keyed to an observable predicate.
- Reference gap → concise reference file with worked examples.

### 4. GREEN — write the minimal skill

- `skills/<name>/SKILL.md` with frontmatter `name`, `description`, optional `license`, short `compatibility`, `metadata`.
- Keep the workflow in `SKILL.md`; move schemas/checklists/attack lists to `references/`.
- Stay ≤500 lines (ideally ≤250 for behavioral skills); one level of references.
- **Self-contained:** relative links stay inside the skill folder; name other skills by ID, never by sibling file path.
- **Portable language:** no harness-specific tool names. Describe capabilities and state the fallback for each optional capability.
- Include: core principle, preconditions, numbered workflow, prohibitions/stop conditions, rationalization table, red flags, handoff.

### 5. Validate

If in this repository, run:

```bash
node scripts/validate-skills.mjs
```

Otherwise check manually: name/folder match, description length, line count, all referenced files exist, no links escaping the folder.

### 6. GREEN — pressure-test with the skill

Run the same baseline scenarios with the skill available. Compare behavior. If the agent still fails, tighten the specific failing instruction using the form rule above.

### 7. REFACTOR — close loopholes

Record each new rationalization in the skill's table, add an explicit counter, and re-test. Use micro-tests for wording when useful (see [pressure tests](references/pressure-tests.md)). Stop when agents comply consistently; remove no-op prose.

### 8. Attribution and security

- If wording, checklists, or scripts are adapted from another project, add its license/notice to `NOTICE.md` and keep required copyright text.
- Scripts must be optional, transparent, dependency-free where possible, and never require network/secrets. Review for exfiltration/prompt-injection risks.
- Run tests on the fixture or a safe sample repo; never production.

## Portability checklist

- [ ] Frontmatter valid per Agent Skills spec; name matches directory; description starts "Use when..."
- [ ] `SKILL.md` ≤500 lines; details in `references/`
- [ ] Every relative link resolves inside the skill folder
- [ ] No harness-specific tool names; capability fallbacks stated
- [ ] No required commands, scripts, network, or model assumptions
- [ ] Plain-file artifacts; degrades honestly when capabilities are absent
- [ ] Probeed with a baseline failure and re-tested with the skill

## Rationalization table

| Excuse | Counter |
|---|---|
| "The skill is obviously clear." | Clear to you ≠ clear to another agent. Run a baseline and with-skill scenario. |
| "It's just a small edit." | Edits change behavior; re-test the affected scenario. |
| "I'll skip the baseline; I know how agents fail." | You don't know the exact rationalization until you observe it. |
| "Add every good practice I know." | Unneeded rules add noise and contradictions; address observed failures only. |
| "I'll copy the wording from that repo." | Check license and add attribution; write original prose where practical. |

## Red flags

- No baseline scenario observed.
- Description missing "Use when..." or over 1024 chars.
- SKILL.md over 500 lines or referencing files outside its folder.
- Harness tool names embedded as requirements.
- Skill says "always/never" without a counter for predictable excuses.
- Validation script not run.

## Handoff

```text
Skill: skills/<name>/SKILL.md
Baseline failure: <observed behavior>
With-skill result: <compliant behavior>
Validator: pass | issues
```
