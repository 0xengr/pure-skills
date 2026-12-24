# Pure Skills design

Pure Skills is a small, portable SDLC skill suite built on four ideas:

1. **Artifact memory over chat memory.** Durable decisions live in `docs/`; run state and evidence live in `.pure/runs/<spec-slug>/` (spec basename, or a short task slug). Any fresh session or helper can resume from files.
2. **Progressive disclosure.** `SKILL.md` carries the process and gates. Detailed schemas, checklists, and authoring rules live in the skill's own `references/`.
3. **Capability fallbacks.** Skills use fresh-context helpers, browsers, sandboxes, or schedulers when available; otherwise they do the documented weaker fallback and say so.
4. **Evidence over claims.** Tests must be seen failing before a fix; completion requires fresh output; security findings require evidence and independent verification where possible.

## Lifecycle

```text
            ┌─ new build ─┐
task → pure-flow ─ existing change ─→ pure-grill → pure-plan → pure-build ─┐
            └─ repair ─────────────→ pure-debug ────────────────────────────────┤
                                                                                 ▼
                                          pure-verify → pure-review → pure-secure → pure-ship
                                                                                 │
                                                                                 ▼
                                                                          pure-maintain (ongoing)
```

`pure-flow` routes; individual skills can also be invoked directly by name.

## Gates

- **Intent gate:** spec and plan on disk show `Status: approved` with acceptance criteria before non-trivial implementation.
- **Evidence gate:** red → green proof, then fresh full verification.
- **Review gate:** independent review and security pass with capped fix loop.
- **Ship gate:** CI parity, rollback, observability, documentation, explicit go/no-go.

## Small-task shortcut

If a change is tiny (roughly ≤2 files, <50 changed lines), low-risk (no auth, payments, migrations, data deletion, public API, or production config), and reversible, skip `pure-grill`/`pure-plan`. Still run `pure-verify` and a focused review. Record why the shortcut applies.

## Self-contained skills

The `skills` installer copies or links each skill directory individually. Therefore a skill may refer to another skill by ID in prose, but must never link to files in a sibling skill folder. Shared templates are duplicated where needed or kept as plain instructions.

## Artifacts

| Path | Purpose |
|---|---|
| `AGENTS.md` | Workspace instructions and command pointers |
| `docs/PRODUCT.md` | Users, outcomes, non-goals |
| `docs/DESIGN.md` | Architecture, boundaries, conventions |
| `docs/SECURITY.md` | Owner threat model and security invariants |
| `docs/QUALITY.md` | Definition of done, constraints, ratchets |
| `docs/specs/<slug>.md` | Approved spec for a feature/change |
| `docs/plans/<slug>.md` | Approved slice plan |
| `docs/SECURITY_BASELINE.json` | Durable security baseline fingerprints |
| `.pure/runs/<spec-slug>/` | Run state, evidence ledger, review reports, findings, baselines |

`.pure/` is ephemeral by default; add it to `.gitignore` unless the team wants to retain run reports.
