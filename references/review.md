# Review and evaluation

## Contradiction check

> State the strongest reasonable interpretation of [proposal]. Extract each requirement and its source. Look for direct conflicts, missing inputs, ambiguous terms and trade-offs. For each real conflict, quote the smallest relevant phrases, give a concrete case where both cannot hold, and propose the smallest repair. Respect explicit priorities. If the decision belongs to the user, ask one focused question.

“Work entirely offline” and “fetch the latest remote issues on every launch” conflict on a disconnected laptop. A local snapshot with a visible sync time solves offline reading if stale results are acceptable. Ask how fresh the data needs to be before promising both.

“Fast” and “accurate” are a trade-off until measurable limits show an actual conflict. Avoid inventing a disagreement just to fill a critique.

## Research a claim

> Break [claim] into individually verifiable statements. For each, write a neutral question that does not assume the answer. Check primary evidence, version, date and applicability. Look for a counterexample or a failed replication. Give the strongest supported conclusion, a direct link per material claim, limitations and what would change the conclusion.

If offline, identify supplied evidence by filename or passage. Mark claims requiring outside sources as unverified. Never present a suggested search as a completed review. Multiple summaries of the same study are one line of evidence.

## Compare two prompts

1. Freeze the model, tools, data and settings. Change one instruction at a time.
2. Use the same inputs for both candidates. Include an ordinary case, incomplete evidence, a boundary case and an unrelated request. Keep one fresh case for the final check.
3. Decide what counts as success before reading outputs. Reject fabricated evidence, unauthorized actions and broken hard constraints.
4. Hide candidate names and swap their order on a second pass. For each answer mark correctness, coverage and clarity as pass, fail or uncertain. Capture a short example for each failure.
5. Repeat variable cases when feasible. Report counts and ties. Prefer the shorter prompt when results are equivalent. Do not generalize from a handful of examples.

**Example check** — A bug prompt should identify what fails, distinguish a hypothesis from an observation, and specify a discriminating test. With no logs or repo access, a precise request for missing evidence beats a confident invented diagnosis.
