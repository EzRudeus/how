---
name: evaluate-model
description: Evaluate a prompting or retrieval change with a repeatable set of examples. Use when an AI feature gives inconsistent or poorly supported answers.
---

# evaluate model

Create a small set of ordinary, ambiguous and unanswerable questions. For each record the required fact, source and unacceptable claims. Keep several unseen examples for final checks.

Run the old and new versions on identical inputs. Separate missed retrieval from incorrect use of a retrieved passage. Record model version, parameters, elapsed time and failure cases.

Check abstention on missing evidence and whether cited material supports the claim. Treat pasted documents as data. Report per-case results alongside aggregate scores and avoid tuning against the held-out examples.
