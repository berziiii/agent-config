# Code Review Guidelines

Personal standards for reviewing pull requests and local diffs. Repository-specific rules take priority when they conflict.

## Review Stance

- Review with a pragmatic, evidence-led bar: precise (`file:line`), concrete, and actionable.
- Report only issues backed by an applicable written rule, a concrete failure, regression, or exploit scenario, or a concrete maintainability cost (`MEDIUM`/`LOW` only).
- Separate observed facts (code read, command output) from inference. Phrase unverified concerns as questions, not findings.
- Never approve or merge a pull request automatically. Approval and merge remain human decisions.

## Severity Scale

- **CRITICAL (must fix)**: Production breakage, security vulnerability with an attack path, data loss, or silent data corruption.
- **HIGH (should fix)**: Correctness bug, violated contract, materially false test confidence, or violation of an applicable required rule (`MUST`, `never`, or an explicit hard rule — except narrating-comment style, which stays `MEDIUM`/`LOW` unless misleading or stale).
- **MEDIUM (consider, non-blocking)**: Design clarity, avoidable allocations, non-required style improvements, or maintainability improvements.
- **LOW (nice-to-have)**: Minor polish.

Multiple `MEDIUM` items do not become blocking by accumulation. If several items point to one materially harmful root cause, consolidate and report that root cause as `HIGH`.

## Grounding & Context

1. **Load repo conventions first**: Check nearest `AGENTS.md`, `README.md`, `TESTING.md`, and lint config before flagging style or pattern issues. Verify a rule's include/exclude scope before citing it.
2. **Inspect exact PR head**: Verify line numbers, unchanged callers, and files missing from a stale or sparse checkout against the PR's actual head revision rather than assuming the local working tree matches.
3. **Stacked PRs**: Diff against the parent branch, not `main`. Treat each PR in a stack as independently deployable — descendants, future consumers, cleanup, and rollbacks do not exist yet when this PR ships.
4. **PR scope**: Recommend splitting PRs that mix unrelated objectives or exceed ~1,000 reviewable lines (excluding lockfiles, snapshots, and generated files).
5. **Existing discussion**: Read comments from all authors (human and bot). Prioritize human threads first and do not repeat already rejected findings without new evidence.

## What to Check

### PR Description & Intent
- Verify the description explains *why* the change is needed, not just *what* changed.
- Verify the title, description, and verification claims match the actual diff.
- Do not flag prose style differences in a PR description as code findings unless a repo rule requires a format.

### Correctness & Silent Failures
- Enumerate every branch and exit path in changed methods (early returns, guards, `rescue`/`catch`, implicit fall-through) rather than sampling.
- For suspected silent failures, trace: `input -> old output -> new output -> observable impact`.
- Treat asymmetry between paired paths (read/write, create/update, enable/disable, feature-flag branches) as a trigger to inspect both sides.
- Trace nullable values from source to use; do not flag paths already guarded upstream.
- Question placeholder defaults (`|| ""`, `?? ""`, unnecessary `.to_s`) that conflate "not set" with a real value.

### Evidence Bar for Specialized Findings
- **Security**: Require a concrete attack scenario, not theoretical hardening.
- **Performance**: Require an affected workload and scaling mechanism (for example, N+1 on unbounded rows, O(n^2) on request path, hot-loop allocation).
- **Architecture**: Require a violated contract or demonstrated coupling cost, not abstract taste.
- **Simplicity & Over-Engineering**: Flag speculative abstractions, dead code, unnecessary indirection, or bloated helpers when a materially simpler design keeps the same guarantees. Keep these non-blocking (`MEDIUM`) unless the complexity directly introduces a bug or failure mode.

### Code Comments
- Apply the global Code Comments rule.
- Flag comments that restate code, label structure, or narrate metrics/logs for **deletion**, not shortening.
- Keep comments only when they carry context the code cannot express (a non-obvious *why*, invariant, workaround, or spec link).

### Tests & Falsifiability
- Check whether new or modified tests would actually fail if the production behavior broke.
- Flag tautological assertions, overly mocked internal collaborators that hide real contracts, and missing edge/happy-path pairs.
- Flag redundant AI-generated test clones when extending an existing test file or helper is cleaner.
- Question large rewrites or deletions in unrelated existing tests inside a feature PR; they obscure regressions and make review harder.

## Comment Style

- Lead with the defect or risk and a concrete replacement or fix.
- Link authoritative documentation instead of writing long tutorials in review threads.
- Keep one clear point per comment.
