# Repository handoff

## First pass

> My task is [outcome] in [repo and branch]. Read the applicable instructions. Check the base revision, working tree and local changes. Find the entry point, the owner of the behavior and the closest test. Follow [example input] to [visible result]. Cite paths and symbols. Separate behavior guaranteed by tests from inferences. Keep this pass read-only.

Without access, request only what is missing — a directory listing, the relevant files, failing output or revision. Never invent a file map or request a full environment dump.

## Explain a system

> Explain [feature] to [reader]. Start with the user-visible effect. Follow one request through the system. At each boundary, name the input, decision, state change and output. Show one failure path and one surprising constraint. End with where I would change the behavior and how I would check it.

For a large system, investigate entry points, state ownership and failure handling separately. Reconcile conflicting evidence against the same revision. Tests may describe intent while a trace shows a regression.

## Find a bug

> Expected [result]. Observed [result] on [environment and revision]. Reduce the example until removing another detail makes the failure disappear. Find the first point where the actual value diverges. Give two plausible causes and a check that separates them. Run available checks within scope. Report the best-supported cause, a minimal correction and a test that would have caught the defect.

Example — searching for “breadth first search” returns nothing. Check whether the entry exists. Compare the original title, indexed text and query. If exact lookup succeeds for “breadth-first search”, test punctuation handling before changing ranking. Also try a partial title, a subject filter and an empty query.

## Pass work to another agent

> Record the goal, revision, changed paths, decisions, unresolved questions and next check. Report only results you observed. If a check was skipped, explain why. Leave unrelated edits alone. Commit, push, merge or deploy only when authorized.

Keep the handoff short enough to use without reading the original conversation.
