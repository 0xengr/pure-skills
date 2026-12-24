# Production readiness checklist

Mark each item `pass`, `fail`, `n/a`, or `unverified` with evidence. Unverified blocking items make the decision NO-GO.

## Build and quality

- [ ] Required CI checks pass on the exact release commit SHA.
- [ ] Tests, typecheck, lint, build ran fresh; runtime/e2e checks performed or explicitly marked unperformed.
- [ ] Dependency lockfile committed; new/updated dependencies reviewed for license/security.
- [ ] No debug flags, test backdoors, or temporary credentials enabled.

## Configuration and secrets

- [ ] Required environment variables validated at startup with clear failure.
- [ ] Secrets come from a secret manager/env injection, never committed; rotation/ownership noted.
- [ ] Production defaults are safe (debug off, least privilege, secure cookies/TLS, rate limits as relevant).

## Data and migrations

- [ ] Schema/data changes use expand → migrate → contract or equivalent backward-compatible flow.
- [ ] Backup/restore or compensating action exists for destructive/irreversible steps.
- [ ] Rollback does not lose newly written data silently.
- [ ] Acceptance/validation queries or checks are identified.

## Release mechanics

- [ ] Build artifact/version/commit identified and reproducible.
- [ ] Deployment order (backend/frontend/migration/worker) documented.
- [ ] Feature flag(s) have owner, purpose, and expiry date.
- [ ] Staged rollout plan: cohort/percentage/canary and observation window.

## Operability

- [ ] Logs include correlation/request IDs and avoid sensitive data.
- [ ] Key metrics/dashboard links identified (errors, latency, throughput, saturation, business KPI).
- [ ] Alerts or on-call escalation path defined for the rollout window.
- [ ] Smoke test steps and expected results written.
- [ ] Rollback trigger thresholds and exact commands documented.

## Communication

- [ ] Changelog/release notes updated; user-facing config/API changes documented.
- [ ] Known limitations/risks and open security findings triaged.
- [ ] Stakeholders/on-call notified if required.
