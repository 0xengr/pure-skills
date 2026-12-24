# Artifact templates

Keep these concise and repository-specific. Delete unused headings.

## docs/PRODUCT.md

```markdown
# Product

## Users and problem
## Outcomes and success measures
## Principles
- ...
## Non-goals
- ...
```

## docs/DESIGN.md

```markdown
# Design

## Stack and runtime
## Architecture and boundaries
## Data and state
## Conventions
## External integrations
## Key decisions
- Decision — reason (link to ADR if any)
```

## docs/SECURITY.md

```markdown
# Security

## Scope
## Principals and assets
## Wanted behavior
## Not wanted / forbidden behavior
## Trust boundaries and entry surfaces
## Invariants
## Validation expectations
## Assumptions (owner must confirm)
## Owner / review date
```

## docs/QUALITY.md

```markdown
# Quality

## Definition of done
- Behavior matches acceptance criteria
- Tests cover changed behavior and run fresh
- Typecheck/lint/build pass (commands)
## Constraints and ratchets
- Example: changed-line coverage >= N%
- Example: no new high-severity dependency findings
## Exceptions and expiry
```

## docs/specs/<slug>.md

```markdown
# <Title>

Status: draft | approved
Date: YYYY-MM-DD

## Problem
## Desired outcome
## Current behavior (existing repos)
## Acceptance criteria
- [ ] Observable, testable criterion
## Non-goals
## Constraints
## Decisions and assumptions
## Risks
## Open questions (non-blocking only)
## Verification plan
- Command / check and expected result
## Out of scope / follow-ups
```
