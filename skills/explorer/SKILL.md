---
name: explorer
context: fork
description: Explore unfamiliar codebases to map architecture, trace execution paths, assess feasibility, or scope a spike. Use when asked "how does X work", "explore this codebase", "spike on Y", "is Z feasible", or "map the architecture". Do not use for implementing production changes.
---

# Codebase Explorer

Turn an open-ended codebase question into an evidence-backed report with exact file paths, traced behavior, and clear next steps.

## Workflow

### 1. Define the Question

- State the exact question to answer and what counts as a useful answer.
- Note that `context: fork` is host-specific (some harnesses run forked with no interactive user dialog; others run inline). Do not block on user input when forked: state your chosen assumptions explicitly and list ambiguities under **Risks, Gaps & Open Questions**. Ask one clarifying question only when running interactively and completely blocked on where to look.
- Read the nearest `README.md`, `AGENTS.md`, or manifest files first to orient on repo layout and tooling.

### 2. Investigate Systematically

1. **Locate entry points**: Use fast index/text search (`git ls-files`, `rg`) to find definitions, routes, CLI entry points, configs, and tests. Tests often reveal intended contracts faster than implementation code.
2. **Trace the real path**: Follow control flow and data flow across boundaries (callers, handlers, storage, background jobs, external clients). Read the actual source lines rather than guessing from file names.
3. **Map dependencies and boundaries**: Identify internal module boundaries, shared libraries, schemas, and external services touched by the path.
4. **Check runtime gates**: Search case-insensitively for feature flags, experiments, environment variables, and configuration switches that alter the behavior. Record what each gate controls and its default.
5. **Note constraints and conventions**: Capture existing patterns, invariants, and tech debt that constrain future work.

### 3. Verify Claims

Before reporting:
- Cite exact `path:line` or symbol names for every behavioral claim.
- Separate **observed facts** (directly read in code or command output) from **inferences** (your interpretation).
- Explicitly list what you did **not** inspect (for example, external services, runtime config stores, or dynamic plugins) and how to verify it.
- Do not modify repository files unless the user explicitly requested a throwaway spike.

## Output Format

Keep the report concise and structured around the question asked:

1. **Answer / Summary**: Direct answer to the question in 2 to 5 bullets.
2. **Key Files & Symbols**: Exact paths and roles of the files that matter.
3. **Architecture & Flow**: Brief component or call-path trace showing how data and control move.
4. **Config, Flags & Dependencies**: Gates, environment settings, or external boundaries that affect behavior.
5. **Risks, Gaps & Open Questions**: Unverified areas, edge cases, or constraints that affect feasibility.
6. **Recommended Next Steps**: Concrete actions to move from discovery to design or implementation.
