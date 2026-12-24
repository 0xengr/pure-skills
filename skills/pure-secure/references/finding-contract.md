# Finding contract

## Record fields

```json
{
  "id": "sec-<fingerprint>",
  "fingerprint": "<stable hash of root cause + location + class>",
  "title": "Short specific title",
  "status": "confirmed | needs_validation | rejected",
  "severity": "critical | high | medium | low | none",
  "confidence": "high | medium | low",
  "category": "authz | injection | secrets | ...",
  "cwe": "CWE-...",
  "file": "path/to/file",
  "line": 123,
  "symbol": "optional function/class",
  "attacker": "who can trigger and preconditions",
  "path": ["entrypoint", "propagation", "sink"],
  "missing_control": "control that should have prevented it",
  "impact": "concrete consequence for an asset",
  "evidence": ["exact source excerpts with file:line", "sandbox observed result if any"],
  "conditions": "required configuration/outside facts (mark assumed)",
  "fix": "smallest source fix",
  "regression_test": "test that would fail before and pass after",
  "threat_model_refs": ["invariant/section"],
  "threat_model_conflict": "optional",
  "change": "introduced | reopened | exposed (diff mode)",
  "known": false,
  "not_reviewed": "optional scope gap"
}
```

## Status rules

- `confirmed`: complete source trace from entry to sink plus demonstrated impact. Execution/reproduction in an allowed sandbox strengthens and is required for runtime-only classes. If execution is impossible/irrelevant (e.g., a missing authorization check directly in source), a complete trace may suffice; state that explicitly.
- `needs_validation`: candidate has evidence but a blocker prevents proof (needs deployment-specific fact, unavailable runtime, missing external state). **Severity must be `none`**; include `blocker` and `validation_plan`.
- `rejected`: claim disproved; include `reason`. Keep to prevent duplicate reports.

## Severity rubric

Severity follows demonstrated impact, never the category name:

- **critical:** trivially reachable compromise of accounts/data/system integrity or broad data exposure.
- **high:** real attacker achieves significant unauthorized access, modification, or data exposure with limited preconditions.
- **medium:** meaningful impact requiring non-trivial preconditions or limited scope.
- **low:** minor impact or strong preconditions; still a real boundary violation.
- **none:** unvalidated (`needs_validation`), rejected, or non-finding.

## Confidence

- **high:** every path step read in source; evidence complete.
- **medium:** one named inferred step (clearly labeled).
- **low:** plausible but unproven — belongs in `needs_validation`, no severity.

## Fingerprints and baseline

- Fingerprint = stable identifier from root cause + vulnerable location + category (not line numbers alone, so moving code does not duplicate findings). Use a short deterministic hash.
- The durable baseline is `docs/SECURITY_BASELINE.json`. It stores only verified findings that are owner-accepted residual risk or verified remediated, with stable fingerprints; never store open critical/high findings, `needs_validation` items, or unverified candidates. Update it only after `verify-findings` confirms remediation/acceptance.
- Diff/audit outputs suppress known base-baseline findings without re-blocking unless the path worsened or was reopened. Diff review reads the baseline from the merge base, never the PR head, so a PR cannot suppress its own findings.
- Verify supplied baseline ids actually exist before trusting suppression; an absent base baseline is an empty baseline (no suppressions), while an unreadable or malformed baseline fails closed (`INCOMPLETE`).

## Report gate mapping

- `BLOCK` / gate `block`: any confirmed, unresolved ("open") finding with severity `critical` or `high`.
- `INCOMPLETE` / gate `incomplete`: no blocking finding, but any in-scope `needs_validation`, malformed/missing output, or required coverage gap.
- `PASS` / gate `pass`: complete required coverage with no confirmed critical/high open finding; medium/low findings are recorded as residual risk.
- `N/A`: security review not applicable.
- Rejected findings never block; `needs_validation` is never treated as clean.

## Remediation handoff

Every actionable finding includes the smallest fix and a regression test direction. After a fix, move to `verify-findings` mode: a fresh verifier reads changed code and runs the regression test; close only when evidence passes. Do not treat "not reported again" as proof of fix.
