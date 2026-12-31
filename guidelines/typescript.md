# TypeScript & React Code Guidelines

Personal standards for writing and reviewing TypeScript, JavaScript, and React code. Repository-specific rules take priority when they conflict.

## Type Safety & Boundaries

- Avoid lazy type or lint bypasses (`any`, `@ts-ignore`, `@ts-expect-error` without an explanation, `eslint-disable`).
- Treat type assertions (`as Foo`, non-null `!`) across API, JSON, URL, or storage boundaries as unvalidated input. Parse or narrow from `unknown` at the boundary with a schema parser or type guard.
- Prefer discriminated unions and exhaustive checks (`never`) over loose optional bags of booleans when representing mutually exclusive states.

## Nullability & Data Fidelity

- Represent "not set" as `undefined` or `null`, never as `""`, `0`, or another placeholder.
- Avoid `?? ""` or `|| ""` defaults that hide missing values until an actual UI boundary (such as a controlled text input) requires a string, and convert back when leaving that boundary.
- Check explicitly (`value === undefined`, `value == null`) rather than relying on truthiness when `""`, `0`, or `false` are valid values.
- Keep external identifiers and values (IDs, model names, keys) exact as received; do not trim, change case, or apply CSS `text-transform` unless requirements call for it.

## Frontend File Organization

- Organize frontend code by the page, route, or feature that owns it. Follow the framework's route conventions.
- Keep components, data loaders, actions, GraphQL operations, and tests next to their owner. Keep server-only code out of browser bundles.
- Name files and directories after the screen or behavior they support. Do not group feature-specific files in app-wide `components/`, `graphql/`, or `server/` directories solely by file type.
- Move code to a shared directory when multiple owners need the same contract. Keep app-wide infrastructure, such as the GraphQL client and generated types, in a shared location.

## React State & Effects

- Derive values during render instead of duplicating state via `useState` + `useEffect` synchronization; duplicated state diverges easily.
- Audit every `useEffect` for async race conditions, cleanup (`AbortController` or cancellation flag), stale closures, and accurate dependency arrays.
- Separate complex domain logic and data transformations into pure TypeScript modules outside components so they stay easy to read and unit test.
- Memoize (`useMemo`, `useCallback`, `React.memo`) only when preserving referential identity for a real consumer or after observing an actual performance bottleneck.

## Performance & Allocations

- Avoid building temporary arrays solely to count or check membership: use `.some()` for predicate checks, `.includes()` or a hoisted `Set#has` for membership checks, and a loop or `reduce` for counts instead of `.filter(...).length`.
- Hoist constant immutable arrays, maps, sets, and **stateless** regular expressions outside functions and render bodies. Never hoist `/g` or `/y` regular expressions (their mutable `lastIndex` leaks across calls), and keep per-call mutable collections local.

## Comments & Style

- Follow the global Code Comments rule: default to no comments, and comment only a non-obvious *why*, invariant, or external browser/library quirk.
- Keep typecheck (`tsc --noEmit`) and linter clean on all touched files without suppressing rules to hide defects.

## Frontend Testing

- Test observable behavior (rendered output, accessible roles, user interactions, error and loading states), not private component internals.
- Stub at network or boundary hooks rather than mocking internal sub-components or utility internals unnecessarily.
- When testing dates, times, or locale-sensitive formatting, pin the timezone/clock explicitly and assert concrete formatted outputs.
