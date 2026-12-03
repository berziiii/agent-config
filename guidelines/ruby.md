# Ruby Code Guidelines

Personal standards for writing and reviewing Ruby and Rails code. Repository-specific rules take priority when they conflict.

## Type Safety (Sorbet)

- Prefer `# typed: strict` on new Ruby files.
- Never lower a file's type strictness (`strict` -> `true` -> `false`) without a clear, documented reason.
- Avoid lazy escape hatches (`T.unsafe`, `T.untyped`, `# rubocop:disable`). If a dynamic boundary or third-party gem requires one, state the reason in one line.

## Structure & Naming

- Place shared helpers in `lib/` (or a domain-neutral namespace), not under transport namespaces such as GraphQL types or controllers.
- Name classes, modules, and methods after what they do, not after their current caller, transport, or vendor.
- Avoid `Struct` and `Data.define` for typed value objects where explicit classes with typed readers and constructors give a clearer API and typing surface.
- Avoid `MyService.call(...)` wrappers that only forward the same arguments to `new(...).call`. Prefer instantiating an object with explicit dependencies (or using a module method for pure stateless functions).
- Prefer positional arguments on narrow private helpers and single-purpose constructors with type checking. Use keyword arguments for optional parameters or broad public APIs where named arguments prevent call-site mistakes.

## Nil & Boundary Handling

- Preserve `nil` as "not set." Avoid unnecessary `.to_s` or `.to_i` conversions and placeholder fallbacks (`|| ""`) that hide `nil` and mask upstream bugs.
- Read a hash key once when both checking and using it:
  - Use `hash.fetch(:key)` for required keys.
  - Use `hash.fetch(:key) { fallback }` for lazy defaults.
  - Avoid `hash.key?(:k)` followed by `hash[:k]`.
- Validate external inputs and numeric boundaries explicitly (for example, `Float::NAN` and `Float::INFINITY` on floating-point payloads).

## Memory & Allocations

Watch for temporary object allocations on freshly built or locally owned collections:

- Prefer direct key assignment over `hash.merge({ k: v })`:
  ```ruby
  hash[:key2] = "value2"
  hash[:key3] = "value3"
  ```
- Prefer `merge!`, `compact!`, `sort!`, and `uniq!` when mutating a freshly created or locally owned object.
  - Beware: `compact!`, `uniq!`, `flatten!`, `reject!`, `select!`, `strip!`, and `gsub!` return `nil` when no change occurred. Never chain or return their return value directly when callers expect the object.
  ```ruby
  tags = { flow: flow_name, scenario: scenario_tag }
  tags.compact!
  tags
  ```
- Prefer `.count { ... }`, `.any? { ... }`, and `.find { ... }` over `.select { ... }.length`. Prefer `.filter_map` over `.map { ... }.compact` only when the block never returns a meaningful `false` (or when `false` should also be dropped), because `filter_map` removes both `nil` and `false`.
- Hoist constant arrays or hashes out of hot methods into frozen constants.

## Identifiers

- When a codebase already supports ULIDs or `SecureRandom.base58`, prefer them over `SecureRandom.uuid` for shorter identifiers that are easy to double-click and copy.

## Rails, ActiveRecord & Background Jobs

- Trace transaction boundaries, model callbacks, `counter_cache`, `touch`, and cache invalidation side effects on every write path.
- Ensure background job arguments are small, serializable primitives, retries are idempotent, and fan-out is bounded.
- Avoid N+1 queries and unbounded loads; batch large table reads (`find_each`, `in_batches`) and check whether soft-deleted rows must be excluded.
- Check schema changes on large tables for locking DDL, concurrent index builds, and safe multi-step column removals.

## Telemetry & Logging

- Do not narrate metric or log calls with comments; use clear metric and event names instead.
- Check sampling rates (`sample_rate`) on low-volume or subset-filtered metrics so global sampling defaults do not silently drop signal.
- Check Rails `filter_parameters` when choosing structured log keys (for example, keys containing `token` or `password` may be replaced with `[FILTERED]`).
- Never log PII (emails, names, phone numbers, raw addresses, IP addresses, auth tokens); log stable internal IDs instead.

## Comments & Linting

- Follow the global Code Comments rule: default to no comments, and comment only a non-obvious *why*, invariant, or external constraint.
- Run RuboCop on changed Ruby files and fix offenses cleanly without adding broad `rubocop:disable` directives.

## Testing (Minitest / Rails)

- Stub at I/O and HTTP boundaries (for example, WebMock) rather than stubbing `.new` on internal collaborators.
- Test both edge cases (`nil`, missing keys, invalid or non-finite inputs) and valid inputs so guards do not silently corrupt normal values.
- Extend existing test files and reuse helpers/fixtures instead of duplicating test boilerplate.
- Keep test assertions aligned with repository lint rules (for example, parenthesized assertion arguments when enforced).
