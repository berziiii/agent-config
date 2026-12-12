# Optional Workflow Handoff

Ordinary tasks need no manifest. Create a handoff only when work must pause, survive compaction, or resume in another session.

Keep one concise Markdown file outside project source containing:
- Original request and later user decisions.
- Repository path and current branch or working-tree state.
- Completed changes and observed verification results.
- Unresolved decisions, risks, and unverified checks.
- Independent-review status when required.
- One exact next action.

Link existing diffs and reports instead of copying them. On resume, re-verify current file and revision state before relying on earlier evidence.
