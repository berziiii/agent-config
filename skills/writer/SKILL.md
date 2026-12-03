---
name: writer
description: Create, review, or revise technical design documents, RFCs, ADRs, and architecture proposals. Use when asked to "write a design doc", "draft an RFC", "write an ADR", "review this design doc", "tighten this proposal", or adapt a technical spec for engineers or leadership.
---

# Technical Design Writer

Author or review engineering design documents that drive concrete decisions and remove implementation ambiguity.

## Before Drafting

1. Identify the **mode** (new document, revision, or review of an existing document).
2. Identify the **audience** (implementing engineers, cross-team reviewers, or leadership) and **scale** (short ADR/proposal vs full design doc). If unclear, ask one clarifying question before drafting.
3. Inspect any referenced code, schemas, prior RFCs, or tickets so claims match the real system. Never invent file paths, API shapes, or metrics.

## Authoring Workflow

1. **Pick only the sections the scope needs** (skip sections that add no decision value):
   - **Short ADR / small proposal**: Context, Decision, Alternatives Considered, Consequences/Risks, Open Questions.
   - **Full design doc**:
     1. **Overview**: Problem (2 to 3 sentences), proposed approach, expected outcome.
     2. **Context**: Current system behavior, constraints, links to related code or prior art.
     3. **Goals & Non-Goals**: Measurable success criteria and explicit scope boundaries.
     4. **Proposed Design**: Architecture, component responsibilities, data/control flow, API/schema contracts, failure modes.
     5. **Alternatives Considered**: Real options evaluated, concrete trade-offs, why this option wins.
     6. **Rollout & Verification**: Phased rollout, feature flags, rollback path, test strategy, key observability signals.
     7. **Risks & Mitigations**: Technical, operational, and security risks paired with concrete mitigations.
     8. **Open Questions**: Unresolved decisions with an owner or concrete decision criteria.
2. **Adapt depth to the audience**:
   - **Engineers**: Include exact contracts, state transitions, edge cases, failure handling, and data schemas.
   - **Leadership**: Lead with user/business impact, timeline, dependencies, key trade-offs, and top risks; move deep technical details to an appendix.
3. **Propose the outline first** for full design docs so the user can adjust scope before you write every section.

## Reviewing an Existing Document

When asked to review a design doc or RFC:
1. Check whether the problem, non-goals, contracts, failure modes, rollback plan, and trade-offs are concrete and internally consistent.
2. Cross-check technical claims against the codebase when available.
3. Organize feedback by severity:
   - **Blocking gaps**: Missing decisions, contradicted facts, unaddressed failure/rollback modes, unclear ownership.
   - **Clarity & structure**: Ambiguous contracts, buried conclusions, missing diagrams or examples.
   - **Minor polish**: Tightening wording or removing filler.
4. For every finding, point to the exact section and suggest a concrete fix.

## Verification Checklist

Before presenting the final draft or review:
- Every claim about **existing** files, symbols, APIs, or metrics is verified against source or explicitly marked `[unverified]`.
- Every **proposed** new API, schema, or contract is clearly labeled as proposed with concrete acceptance criteria.
- Goals are measurable and non-goals clearly bound scope.
- Every alternative includes real trade-offs (no strawmen).
- Failure modes and rollback behavior are specified for any production change.
- Every open question states what decision is needed to close it.
