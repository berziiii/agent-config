# Testing Guidelines

Personal standards for writing and reviewing tests across languages. Repository-specific rules take priority when they conflict.

## Falsifiability First

Every new or modified test must prove it can detect wrong behavior. Establish at least one of these:
- A meaningful defect in the production behavior under test would make the test fail; or
- The test asserts an independently observable outcome not derived from the same code, constant, or calculation as the implementation.

Avoid three materially false-confidence traps:
- **Tautologies**: Asserting a stubbed value back or computing the expected value with the same logic/object as production.
- **Invalid test doubles**: Using a stub, fake, or mock whose behavior or return shape does not match the real dependency. Always inspect the real dependency contract before writing or trusting a double.
- **Overly broad assertions**: Partial matches or loose checks that stay green even when output is corrupted.

## Boundaries & Doubles

- Stub at I/O, network, clock, or external service boundaries (for example, HTTP stubs), not by stubbing constructors (`.new`) or mocking private internals.
- Respect repository rules on banned test mechanics (such as calling private methods via reflection, global env mutation, or framework monkey-patching).
- Test public contracts and observable side effects rather than coupling assertions to private helper structure.

## Coverage Shape

- **Pair edge cases with happy paths**: Whenever you test guards, filters, or sanitizers (`nil`/`null`, missing keys, invalid or non-finite inputs), also assert that valid inputs pass through intact.
- **Cover material failure paths**: Include error handling, timeouts, authorization failures, boundary inputs, and idempotency/retry behavior where relevant.
- **Reuse before duplicating**: Extend existing test files and shared fixtures/helpers instead of creating repetitive AI-style clone tests.
- **Keep diffs scoped**: In a feature PR, do not rewrite or delete large sections of unrelated existing tests; it obscures regressions and slows review.

## Comments & Verification

- Apply the global Code Comments rule: a clear test name plus arrange/act/assert explains the test. Comment only a non-obvious *why* (fixture quirk, timing constraint, workaround).
- Run the linter on all touched test files and fix every test lint offense.
- Run targeted tests for every modified test file, then the narrowest relevant suite (or full suite when fast).
- Report exact commands run, observed pass/fail counts, and any suites not run. Green tests are necessary evidence, not proof of non-breaking production behavior.
