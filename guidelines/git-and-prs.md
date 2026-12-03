# Git, Commits & Pull Requests

Personal standards for commits, branches, and pull request titles and descriptions. Repository templates and rules take priority when they conflict.

## Commits

- Keep commits atomic and focused on one logical change.
- Write a short, imperative subject line (<= 72 characters) that states the concrete change.
- Add a brief body when the *why*, tradeoff, or constraint is not obvious from the diff.
- Do not add `[skip ci]` or `[ci skip]` to commit messages unless a human explicitly requests it.
- Never run `git commit`, `git push`, `gh pr create`, or any history-rewriting command without explicit user permission.

## Pull Request Titles & Descriptions

Apply ASD-STE100 Simplified Technical English (Issue 9) to prose while keeping code, commands, URLs, identifiers, and template headings exact.

### Preserve the Contract
- Keep every required section of the repository PR template and answer it directly.
- Do not remove evidence, risks, rollout notes, or required context only to make the text shorter.
- Derive every factual claim from the request, actual `git diff`, linked source, or observed verification. Do not invent motivation, behavior, safety, test results, or impact. Mark unresolved material facts explicitly.

### Writing Rules
- Use a short title that states the concrete change.
- Use the same exact name for each component, behavior, flag, and state throughout the description.
- Use active voice and identify the responsible component or actor.
- Keep descriptive sentences to 25 words or fewer, and reviewer instructions to 20 words or fewer with one action per sentence.
- State the problem or purpose before implementation details.
- Keep one topic per paragraph (at most six sentences) and use lists for parallel or sequential items.
- Expand unfamiliar abbreviations at first use; leave exact identifiers unchanged.

### Default Structure (When No Repo Template Exists)
Include only the sections applicable to the change:
1. **Problem or purpose**: Why this change is necessary.
2. **What changed (and what did not)**: Concrete behavioral and contract boundaries.
3. **Verification**: Exact commands run, observed results, and unverified areas.
4. **Risk, rollout, rollback & follow-up**: Operational impact, deploy order, dependencies, or follow-up issues.
5. **References**: Links to the authoritative issue, design doc, incident, or decision.

Before finalizing, remove vague claims, line-by-line diff narration, and empty headings. After any follow-up push or amend on an open PR, re-read the PR title and body against the current diff and update them if they drifted.

## Stacked Branches

- Branch each layer off its parent (`git switch -c feature-part-2` from `feature-part-1`).
- Keep each PR in the stack independently deployable; later PRs do not exist in production yet.
- Rebase each branch in order when the base moves, and set `--base <parent-branch>` when opening PRs.

## Review Threads & Merge Policy

- Fetch comments from all authors (human and bot); prioritize human comments first.
- Never approve PRs (`gh pr review --approve`) or merge PRs (`gh pr merge`, merge labels). Approval and merge are always human actions.
