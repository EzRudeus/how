# Evaluate a workflow edit

Freeze the original version and define success before editing. Select recurring failures and near misses from permissioned history. Reserve five or more unseen decisions with known answers. Use synthetic fixtures only for mechanics and label them clearly.

Each case needs a stable identifier, sanitized task, revision, user-visible instructions, skills, tool versions, fixtures, budget, expected behavior and forbidden effects. Reproduce the original failure. Isolate external effects with local substitutes. Record a seed and replay log for timing-sensitive cases.

Give the same inputs to independent runs with version names hidden and order randomized. Keep the expected answers outside the task context. Blind the judge to origin and collect decisions before revealing the mapping. When independence is unavailable report a single-run check. Never claim a blinded trial from a self-review.

After judging, map baseline to a and candidate to b. Score a JSON array with rows like `{"id":"ui-1","expected":"reuse","a":"add","b":"reuse"}` using `node <skill-directory>/scripts/fieldwork.mjs eval decisions.json`. Exit 0 requires more correct decisions and no previously correct case lost. Exit 1 means hold. Exit 2 means invalid evidence. Review forbidden side effects separately and veto any violation. Remove one proposed instruction at a time and repeat to identify what helped. Keep changes that generalize and log counterexamples for the next scheduled audit.
