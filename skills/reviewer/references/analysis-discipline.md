# Analysis Discipline

## Enumerate, Do Not Sample

Sampling is how reviews miss the sibling case. For any method you assess, list every exit and branch and verify each path: early returns, `rescue`/`catch` blocks, guard clauses, and implicit `nil`/`undefined` fall-through when no branch matches.

For paired paths — POST/PUT, on/off, create/update, read/write, success/failure — inspect both sides. Asymmetry is an investigation trigger, not automatically a finding; report it only when authoritative intent, an applicable rule, or a concrete failure scenario proves the difference is defective.

When a prior review found one instance of a defect, inspect sibling paths for the same bug rather than assuming only the reported line was affected.

## Deployment & Rollback Compatibility

For every runtime change (even non-stacked PRs), check the relevant deployment transitions:

- **Mixed-version execution:** old and new code running together, including external callers and both states of any feature flag.
- **Data & queue compatibility:** old persisted records, cache entries, or queued jobs read by new code; new records or payloads read by old code during rollout or rollback.
- **Destructive changes:** column, field, constant, or endpoint removals must confirm no live caller still depends on them in the deploy window.

## Reality Checks

- Verify production runtime paths rather than assuming test doubles reflect production behavior.
- Distinguish missing data from explicit zero in metrics, alerts, and fallbacks.
- Flag broad exception rescues that convert permanent failures into silent success.
- Check logs, metrics, traces, and error context for sensitive data or PII exposure.
