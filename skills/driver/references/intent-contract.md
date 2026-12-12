# Source-Backed Intent

Use the user's request, later explicit user decisions, and applicable repository rules as authority. Assistant plans and discovery suggestions are proposals, not approval.

For ordinary work, keep intent in the conversation. Before delegating or pausing a long task, preserve only the relevant verbatim requirements and their source in a concise handoff.

## Before Editing

Identify:
- Requested behavior and acceptance criteria.
- Explicit non-goals and negative constraints.
- Applicable repository constraints.

Use [approval-boundaries.md](approval-boundaries.md) for unresolved decisions. If repository constraints conflict with the request, stop the affected work and explain the conflict rather than silently deviating.

## Delegation

Give a read-only reviewer or scout the relevant source excerpts, scope, paths, and unresolved questions. Require it to separate verified facts from inference. A read-only delegate cannot approve scope or architecture changes.

An independent reviewer compares request → implementation → diff before judging code quality. Missing support for a requested behavior or an unauthorized material deviation is blocking.

## Completion

Map each material requirement and negative constraint to inspected code and a falsifiable check. Record explicitly approved deviations. Report unresolved conflicts or unavailable verification rather than claiming completion.
