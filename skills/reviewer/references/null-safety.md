# Null Safety

Trace each suspected nullable value from source to use. Do not flag a type-level possibility without a reachable runtime path, and do not trust non-null annotations across serialization or untyped boundaries.

Common traps that hide real failures:
- Truthiness checks (`if (!x)`) that accidentally discard valid `0`, `""`, or `false`.
- Type assertions (`as T`) and non-null assertions (`!`) that bypass static checks on external data.
- Optional chaining (`?.`) or Ruby `try` that silently masks a missing required value or typo instead of failing at the source.
- Placeholder defaults (`|| ""`, `?? ""`, `.to_s`) that conflate "not set" with a real value.

For every finding, cite: value source → missing or ineffective guard → reachable use → observable failure.
