# Domain-Specific Checks

Load only the sections matching the changed paths. Repository rules outrank this checklist.

## Rails, SQL & Background Jobs

- Trace transaction boundaries, callbacks, `counter_cache`, `touch`, and cache invalidation side effects.
- Verify job arguments are serializable, retries are idempotent, and fan-out is bounded.
- For large tables, check locking DDL, concurrent indexes, and safe multi-step deploy order for column/table removals.
- Check query plans and shard/tenant scoping where applicable to prevent unbounded scans or cross-tenant leaks.

## React & TypeScript

- Check async effects, cleanup, stale closures, race conditions, and dependency arrays against observable behavior.
- Treat type assertions (`as`, `!`) across API, storage, or serialization boundaries as unvalidated input.
- Distinguish intentional derived state from duplicated state that can diverge.

## Cross-Cutting Evidence Bar

- **Security:** Require a concrete attack scenario (attacker-controlled input → broken boundary → impact), not theoretical hardening.
- **Performance:** Require an affected workload and scaling mechanism (N+1 on unbounded rows, O(n²) on request path, unbounded memory growth).
- **Architecture:** Require a violated contract or demonstrated coupling cost, not abstract taste.
- **Simplicity & over-engineering:** Flag speculative abstractions, single-use wrappers, dead code, or unnecessary indirection with a concrete simpler alternative (`MEDIUM` unless it causes a concrete bug or hazard).
