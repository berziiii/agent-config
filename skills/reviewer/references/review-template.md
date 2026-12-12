# Formal Review Output Template

Use this layout when a full structured review is requested. Omit sections that do not apply, except `Conventions loaded:`, `Intent Conformance`, and `Verified vs Limits`, which are always required.

```text
Conventions loaded: <paths to AGENTS.md, README.md, TESTING.md, lint configs read>

### Intent Conformance
- Sources: <PR body, linked issues, design docs consulted>
- Conformance: <CONFORMS or concrete gap between requested intent and diff>
- Negative constraints / non-goals: <verified or violated>

### Summary
<Two to four sentences: overall assessment, key risks, and recommendation>

### Blocking Findings (CRITICAL / HIGH)
- **[HIGH] `path/to/file:line`** — <concrete defect and failure scenario>
  Fix: <exact change that makes the PR approvable>

### Non-Blocking Notes (MEDIUM / LOW)
- **[MEDIUM] `path/to/file:line`** — <concise improvement or simplicity note>

### Test Coverage & Falsifiability
<Whether tests exercise changed behavior and would fail on regression; any gaps>

### Verified vs Limits
- Verified: <files, callers, and commands inspected>
- Limits: <unverified runtime paths, skipped suites, or truncated context>

### Verdict
<APPROVE recommendation | REQUEST CHANGES | NEEDS DECISION>
```
