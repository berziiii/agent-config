# PR Plumbing: Fetching and Posting

Provider commands for reading pull requests and discussion threads. If the active repository's `AGENTS.md` specifies another PR CLI, follow that repository's tool; otherwise default to `git` and `gh`.

## Get the Diff & Metadata

- Local branch: `git diff <base>...HEAD` (`--stat`, `--name-only`).
- GitHub PR:
  - `gh pr view <number> --json url,title,body,baseRefName,headRefName,headRefOid,state,isDraft,files,commits`
  - `gh pr diff <number>`
- For a stacked PR, diff against the parent branch rather than the repository default branch.
- Verify line numbers and unchanged files at the exact head commit (`git show <head_sha>:<path>` or `gh api repos/<owner>/<repo>/contents/<path>?ref=<head_sha>`), not a stale local checkout.

## Read All-Author Discussion

Fetch conversation comments, submitted reviews, and inline review comments across all pages without filtering bots. Prioritize human threads during synthesis while preserving bot findings:

```bash
gh api repos/<owner>/<repo>/issues/<number>/comments --paginate
gh api repos/<owner>/<repo>/pulls/<number>/reviews --paginate
gh api repos/<owner>/<repo>/pulls/<number>/comments --paginate
```

When whether a review thread is still open or outdated affects the verdict, also check resolved/outdated thread state through the provider's review-thread API (for example, GitHub GraphQL `pullRequest.reviewThreads { nodes { isResolved isOutdated } }`). State any retrieval limit explicitly rather than treating partial conversation data as complete.

Check whether CI failures belong to superseded commits before reporting red CI.

## Posting (Only When Explicitly Authorized)

Never post, approve, or merge unprompted. When explicitly asked to post a comment review, verify every inline path and line against the PR's current `head_sha` first.
