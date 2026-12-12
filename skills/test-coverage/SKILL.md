---
name: test-coverage
description: Assess test coverage for changes on the current branch, or add missing tests, update stale tests, remove duplicative or obsolete tests, and fix test lint errors when asked to edit. Use for "check test coverage" (read-only gap report) or "add tests for my changes", "write missing tests", "update tests", and "fix test linting" (edits).
---

# Test Coverage

Assess test coverage for the current branch's diff, and — when editing is requested — bring test coverage and test linting to a clean, falsifiable state.

## Choose Mode First

- **Assess mode (read-only)**: Triggered by `"check test coverage"`, `"audit test coverage"`, or `"what tests are missing"`. Run Steps 1 and 2 only; do not edit or delete files. Return the prioritized gap report and ask before writing tests.
- **Edit mode**: Triggered by an explicit request to add, write, update, clean up, or fix tests or test linting. Run Steps 1 through 4.

## Workflow

### 1. Inspect the Branch and Repo Conventions

1. Determine `<base>`: use the existing PR's base branch when one exists, the parent branch for stacked branches, or the repository's default branch otherwise.
2. Inspect all local change layers: committed branch changes (`git diff <base>...HEAD`), staged changes (`git diff --cached`), unstaged changes (`git diff`), and untracked files (`git status`).
3. Read the repository's `AGENTS.md`, `README.md`, or CI config first for exact test and lint commands.
4. If no instructions define commands, detect the runner from project files (`Gemfile`, `package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`).
5. List every added, modified, or removed behavior, public contract, branch, and error path.

### 2. Assess Coverage Gaps

Map existing test files to the changed code and identify:
- **Missing coverage**: New behaviors, edge cases, boundary inputs, and error paths with no test.
- **Stale tests**: Assertions or fixtures that no longer match intentional behavior changes.
- **Obsolete or duplicative tests**: Tests covering removed code or duplicating an existing test case without adding a new invariant.

Stop here and return the report when in **Assess mode**.

### 3. Edit Tests Carefully (Edit Mode Only)

- **Extend before duplicating**: Prefer adding a focused case to an existing test file or reusing existing helpers/fixtures over creating near-duplicate test files.
- **Keep diffs tight**: Do not rewrite or reformat unrelated tests in the same file.
- **Test behavior at the right boundary**: Assert observable outcomes and contracts, not private implementation details. Stub at I/O or external boundaries rather than mocking every collaborator.
- **Verify doubles against reality**: Check real dependency return shapes and behavior before writing or keeping a stub or fake.
- **No narrating comments**: Apply the global Code Comments rule — a clear test name plus arrange/act/assert explains the test. Comment only a non-obvious *why* (fixture quirk, timing constraint, workaround). Remove stale or narrating comments in tests you touch.
- **Safe removals only**: Remove an existing test only when you can state why it is obsolete or strictly covered by another test.
- **Do not silently mask bugs**: If a failing test exposes a production bug, stop and report it rather than weakening the assertion or editing production code unasked.

### 4. Verify Falsifiability, Lint & Tests (Edit Mode Only)

1. For each new or modified test, confirm it is falsifiable: verify it fails against a broken implementation (for example, by testing before the fix or mentally/empirically mutating the behavior) or name the independent oracle it asserts. Reject tautological assertions.
2. Run the repository's linter on all added or modified test files and fix every test lint error.
3. Run targeted tests for every modified or added test file, then the narrowest relevant test suite (or full suite when fast).
4. Inspect full output for failures, skipped tests, and new warnings.

**Done when (Edit mode)**:
- Every added or modified test file passes with zero failures.
- Test linting reports zero errors on touched files.
- Each new or modified test is falsifiable (observed failing on a defect or tied to an independent oracle).
- Every changed public behavior and material edge case has coverage, or any uncovered gap is stated explicitly with the reason.

## Output Format

Report concisely:
1. **Mode & Scope**: Assess or Edit mode, `<base>` ref, and changed production files analyzed.
2. **Coverage Findings / Test Changes**: Gaps found (Assess mode) or each test file added, modified, or removed with what changed and why (Edit mode).
3. **Verification**: Exact test and lint commands run, observed pass/fail counts, falsifiability check, and any suites not run.
4. **Remaining Gaps**: Uncovered edge cases, environment limits, or suspected production bugs found.
