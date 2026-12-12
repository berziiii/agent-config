# Testing and Falsifiability

## Establish That Tests Detect Wrong Behavior

For every new or modified test (and pre-existing tests asserting on changed code), confirm at least one of:
- A meaningful implementation mutation would make the test fail; or
- The test asserts an independently observable outcome not derived from the same implementation code.

## High-Severity Test Findings

Report `HIGH` only when evidence demonstrates materially false confidence:
- **Tautology:** The assertion rechecks a stubbed value or derives its expected value from the same variable, constant, or computation as the implementation.
- **Invalid test double:** A stub, fake, or mock supplies behavior or a return shape that the real dependency does not.
- **Concrete false confidence:** The test stays green under a meaningful defect that violates the promised behavior (for example, an overly broad regex or partial match that accepts corrupted output).

Missing edge or error branches without false confidence are `MEDIUM` unless the untested path carries high production risk.
