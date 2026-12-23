# Prompt workshop

## Turn a rough request into a usable prompt

> Rewrite my brief for [agent and audience]. Preserve the outcome, constraints and examples. Separate instructions from source material. Replace vague adjectives with checks a reviewer could perform. Identify conflicting requirements before resolving them. Keep the prompt as short as the task permits. Give me the final prompt first, then list any consequential assumptions.

## Choose the technique that addresses the failure

| Symptom | Technique | Wording to borrow |
| --- | --- | --- |
| Agent starts editing too soon | Stage the work | Inspect first. Stop after identifying the failing boundary. |
| Generic advice | Ground in evidence | Tie each finding to a path, observation or source. |
| Too much context | Select relevant material | Start with the failing example. Follow dependencies only while they explain it. |
| Inconsistent labels | Give contrasting examples | “Payment failed twice” is a defect. “Add cash payments” is a feature request. If evidence is missing, label it unclear. |
| Wrong format | Define the output | Return one row per defect with impact, evidence and next check. Skip duplicates. |
| Overconfident claims | Allow abstention | If the source cannot establish the answer, state exactly what remains unknown. |
| Fragile plan | Test the opposite | What observation would overturn this recommendation? Look for it before finalizing. |
| Endless revisions | Set a stop condition | Stop once the original failure and the nearest working case both pass. |

## Worked rewrite

**Brief** — Make search smarter.

**Usable prompt**

> Investigate why searching for “self attention” misses “Self-attention”. Compare query and title normalization. Preserve literal partial matches and subject filters. If a local fix is authorized, add a failing regression test before changing matching. Verify both spellings, a partial title and a query with no matches. Summarize the changed behavior and any check you could not run.

**Why it works** — One concrete failure defines the scope. The neighboring cases protect behavior people already rely on. A ranking redesign would need separate evidence.

## Compress a long prompt

> Keep the objective, required inputs, authority limits, output form and acceptance checks. Remove duplicated rules and irrelevant history. Preserve exact identifiers and examples that distinguish correct behavior from a near miss. Flag any meaning lost in the shorter version.
