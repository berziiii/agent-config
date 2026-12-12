---
name: create-pr
description: Draft or update a pull request title and description grounded in the actual diff, commit history, and observed verification. Use when asked to "write a PR description", "draft PR body", "update PR description", "suggest a PR title", or before opening a pull request.
---

# Pull Request Author

Draft or revise a concise, evidence-backed PR title and description without fabricating motivation, scope, or test results. Runs inline in the active conversation so it can read observed verification from this session and refine text interactively.

## Workflow

1. **Determine the exact base and scope**:
   - For an existing PR, read its actual base and head branches from the PR provider first (do not assume the repo default branch; release and stacked branches differ).
   - For a new PR, use the user-requested base or parent branch in a stack; fall back to the repo default branch only when neither applies.
   - Run `git status`, `git log <base>..HEAD --oneline`, `git diff --stat <base>...HEAD`, `git diff <base>...HEAD`, `git diff --cached`, and `git diff`. Clearly distinguish committed branch changes from staged or unstaged working-tree changes.
   - Check for a repository PR template (`.github/pull_request_template.md`, `.github/PULL_REQUEST_TEMPLATE/`, or repo `AGENTS.md` instructions).
2. **Apply the Git & PRs guideline**:
   - Read `git-and-prs.md` from installed local guidelines (`~/.pi/agent/guidelines/git-and-prs.md`, `~/.claude/guidelines/git-and-prs.md`, or `${CODEX_HOME:-~/.codex}/guidelines/git-and-prs.md`), or from `../../guidelines/git-and-prs.md` relative to this skill directory when present. If no local copy exists (for example in package-only or remote installs), fetch `https://raw.githubusercontent.com/berziiii/agent-config/refs/heads/main/guidelines/git-and-prs.md`. Never load an unrelated `guidelines/` file from the target repository.
   - Keep every required section from the repository template if one exists; otherwise include only applicable sections (Problem/Purpose, What Changed & Did Not Change, Verification, Risk/Rollout/Rollback, References).
   - Follow ASD-STE100 rules for prose: active voice, concrete title, short sentences (<= 25 words for descriptions, <= 20 words for reviewer actions), consistent exact identifiers.
   - Cite only verification commands and results actually observed in this session or supplied by the user. If checks were not run, state that explicitly instead of inventing pass counts.
3. **Sync existing PRs**:
   - When updating an open PR after new commits or amends, read the current title and body, compare against the latest diff, and fix any stale claims or missing changes.
4. **Verify before output**:
   - Confirm every file, symbol, flag, and behavioral claim matches `git diff`.
   - Remove vague filler, line-by-line diff narration, and empty headings.
   - Do not run `gh pr create`, `gh pr edit`, or `git push` unless the user explicitly approved that action.

## Output

Return the proposed **Title** and **Body** ready to copy or apply. If the user asked for paste-ready text only, omit commentary around it.
