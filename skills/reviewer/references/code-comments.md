# Code Comments

The default is NO comment. Self-documenting code (clear names, small functions) beats narration.

**The deciding test:** Could a competent engineer reading this code understand it without the comment? If yes, it is narration — delete it. Keep a comment only when the current code cannot express a necessary external reason, invariant, tradeoff, or workaround.

**Flag for deletion** (`MEDIUM`; `LOW` if isolated):
- Restating what the code says (`# increment i`, `# call super`, `# reset store`).
- Echoing a well-named method, variable, metric, or log line.
- Section labels or step narration mirroring the structure right below them.
- `"so that X"` explanations where `X` is self-evident from the call.
- Stale comments, commented-out code, or references to a PR/review round.

Recommend **deletion, not rewording**. If a comment compensates for an unclear name, recommend renaming the symbol instead.

**Flag a missing comment** when correctness depends on a fact the code cannot express:
- A non-obvious ordering invariant or concurrency requirement.
- A workaround for an upstream bug or external API quirk (with issue/spec link).
- A deliberate non-obvious tradeoff or backward-compatibility constraint.
