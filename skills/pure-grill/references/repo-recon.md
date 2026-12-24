# Repository reconnaissance

Read only; do not edit during recon.

## Checklist

1. **Instructions:** `AGENTS.md`, `CLAUDE.md`, `.agents/`, `.opencode/`, `.cursor/rules`, contributing docs.
2. **Project docs:** `README`, `docs/PRODUCT.md`, `docs/DESIGN.md`, `docs/SECURITY.md`, `docs/QUALITY.md`, ADRs, glossary.
3. **Stack detection:** manifests and lockfiles (`package.json`, `pnpm-lock.yaml`, `pyproject.toml`, `Cargo.toml`, `go.mod`, `pom.xml`, `build.gradle`, `Gemfile`, `composer.json`, etc.).
4. **Commands:** inspect scripts and CI to record exact test, lint, typecheck, build, format, migration, and e2e commands. Prefer project scripts over guessed runner invocations.
5. **Architecture:** top-level directories, entry points, module boundaries, data stores, external integrations.
6. **Existing behavior:** relevant tests and call sites; recent commits touching the area.
7. **Constraints:** required runtime versions, env vars (names only, never values), feature flags, deploy setup.
8. **Security context:** `docs/SECURITY.md`, auth boundaries, trust boundaries, secrets handling, dependency manager.
9. **Work state:** current branch, uncommitted changes, baseline test state if safe to run.

## Output

Write a concise fact summary (5–10 bullets) with file references. Flag:

- contradictions between docs and code,
- missing commands/docs,
- failing baseline checks,
- assumptions that need owner confirmation.

Never copy secret values into chat or the spec.
