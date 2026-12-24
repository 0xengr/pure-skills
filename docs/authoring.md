# Authoring Pure Skills

When adding or changing a skill:

1. Pick a trigger that is distinct from existing skills. Start the description with "Use when..." and include likely user keywords/symptoms.
2. Keep the workflow in `SKILL.md`; move schemas, checklists, and attack-class tables to `references/`.
3. Write behavior-shaping rules as positive recipes plus a short rationalization table where agents commonly cut corners.
4. Keep the folder self-contained: no links outside the skill directory, and refer to other skills by ID.
5. Use capability language, not harness tool names. State the fallback for every optional capability.
6. Run `node scripts/validate-skills.mjs`.
7. Pressure-test: run a realistic prompt without the skill, record the failure; run it with the skill and verify compliance; tighten loopholes.
8. For any wording or workflow adapted from an existing project, add attribution to `NOTICE.md`.

See `pure-forge` for the complete authoring and pressure-test workflow.
