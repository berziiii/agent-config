---
name: driver
description: "Implement, debug, fix, or refactor code through a disciplined adaptive workflow: inspect, confirm intent, make the smallest complete change, verify, and run an independent review on runtime changes. Use for multi-step coding work, bug fixes, refactors, or /implement and /implement-and-review workflows. Review-only requests use the reviewer skill; PR-description-only requests use the create-pr skill."
---

# Implementation Driver

Drive multi-step coding work from request to verified change with clear intent boundaries, minimal diffs, and mandatory review on runtime changes.

## Review Policy

Select the review policy from the request (default to **required** when unspecified):

- **adaptive (`/implement`):** Skip independent review only for changes with no runtime effect (for example, a documentation typo or isolated test-only coverage addition when application, CI, and tooling contracts stay unchanged). State when review was skipped.
- **required (`/implement-and-review` or default):** Run an independent review pass after implementation and verification.

Changes to production code, runtime configuration, dependencies, CI, or developer-tool execution always require review — a small diff and green focused tests do not waive review.

When the request concerns a prior incident, failed deploy, revert, or failed review, always use **required**, identify the prior failure from source evidence, and verify that the regression test or production-path check detects it. If incident details are unavailable, state `Incident cause not verified` and do not claim prevention.

## Workflow

1. **Inspect:** Read the relevant code, repository `AGENTS.md` / `README.md`, and current diff. When the host supports read-only discovery subagents and the area is unfamiliar, delegate bounded read-only discovery first; otherwise inspect directly.
2. **Confirm intent:** Apply [references/intent-contract.md](references/intent-contract.md) and [references/approval-boundaries.md](references/approval-boundaries.md). Ask one question only when a material requirement or architecture choice is unresolved.
3. **Implement:** Make the smallest complete change directly. Preserve unrelated user changes and follow repository conventions and code-comment rules.
4. **Verify:** Run focused tests, lint, and type checks appropriate to the change. Check deployment and rollback compatibility ([../reviewer/references/analysis-discipline.md](../reviewer/references/analysis-discipline.md)) and record exact commands and observed results.
5. **Review:** When review is required:
   - If the host supports read-only review subagents or teammates, dispatch one independent read-only reviewer against the completed diff using the [reviewer skill](../reviewer/SKILL.md) with requirements, acceptance criteria, changed paths, repo rules, and observed verification.
   - If the host does not support subagents, complete a full self-review pass following [../reviewer/SKILL.md](../reviewer/SKILL.md) and disclose `"Self-reviewed (independent subagent unavailable)"` in the final report. Never present self-review as independent review.
   - Escalate to focused specialist lenses only for a concrete unresolved gap or an explicit deep-review request.
6. **Finish:** Resolve verified findings, rerun affected checks, report changed paths and observed verification, and ask before any git commit, push, or PR creation.

## Durable Handoff

Do not create a manifest for routine work. Only when work must pause, survive context compaction, or continue in another session, write a concise handoff following [references/workflow-handoff.md](references/workflow-handoff.md).

## PR Titles & Descriptions

When asked to draft or update a PR title or description, follow the [create-pr skill](../create-pr/SKILL.md) and `guidelines/git-and-prs.md`. Drafting text never authorizes PR creation or remote updates.

## Completion Criteria

Work is complete only when:
- Every requested behavior and negative constraint maps to inspected code and a falsifiable check.
- All required verification checks (tests, lint, type checks) ran and passed with observed output reported.
- Required review ran — via an independent reviewer when the host supports subagents, or via an explicit disclosed self-review pass on single-agent hosts — and all verified blocking findings are resolved or explicitly deferred by the user.
- Green tests are never presented alone as proof of non-breaking production behavior.

If any required verification check cannot run (or independent review fails on a host where it is available), stop and report the change as **unverified, not ready** instead of claiming completion.
