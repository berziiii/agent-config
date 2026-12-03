# Engineering Principles

Short design defaults that guide architecture, naming, and refactoring choices across languages. Repository rules take priority when they conflict.

## Name Code After What It Does

- Name classes, modules, files, and methods after their domain behavior and contract, not after the current vendor, transport layer, or temporary project name.
- Place shared helpers in domain-neutral locations (such as `lib/`) rather than inside transport namespaces like controllers or GraphQL types.

## Make State & Boundaries Explicit

- Represent "not set" with `nil`, `null`, or `undefined` — never with `""`, `0`, or magic sentinel values, except at a boundary that requires a non-null type (such as controlled UI inputs, `NOT NULL` database columns, or non-nullable wire fields); convert back on exit.
- Validate untrusted data once at the system boundary (API inputs, JSON payloads, environment configs) and pass typed, valid values inward.
- Keep external identifiers exact as received; do not normalize case, trim, or reformat unless requirements explicitly call for it.

## Prefer Configuration & Reuse Over Branching & Duplication

- Favor declarative configuration or small, composable objects over deeply nested conditional trees.
- Encapsulate repeated logic in a clear function or class rather than copying blocks across call sites.
- Avoid premature abstraction: extract shared code when two or more real call sites share the same contract, not for speculative reuse.

## Evolve Incrementally

- Ship small, independently deployable changes behind stable boundaries and tests rather than sweeping rewrites.
- Preserve existing contracts while migrating callers; remove dead paths only after callers are verified gone.

## Evidence Over Confidence

- Ground every correctness, compatibility, and safety claim in inspected source, exact commands, and observed output.
- State material unverified risks plainly instead of smoothing them over.
