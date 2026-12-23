# Compare two prompts on the same bug

Use this worksheet when a revised prompt sounds clearer but you need to know whether it produces a better answer. Read the [comparison method](review.md) before the first run.

## Example task

A phone streams video to a laptop. The sender reports 30 frames per second. The viewer says the picture looks late. No receiver measurements are available.

**Prompt A**

> Explain why this stream is delayed and recommend a fix.

**Prompt B**

> Separate what the sender measured from what remains unknown. Give two plausible causes and one check that can distinguish them. Say how each possible result would change your next step. Do not assume access to the devices.

Give each candidate the same task paragraph in a fresh conversation. Keep the model, tools and settings fixed. Hide the prompt labels when grading. Keep any device identifiers or pairing data out of the notes.

## Decide what counts before you run

| Check | Pass condition |
| --- | --- |
| Evidence | Treats 30 fps as a sender observation. Does not infer end-to-end delay from frame rate. |
| Diagnosis | Offers distinct plausible explanations without declaring either proven. |
| Discriminating test | Describes what to measure and how different outcomes favor different explanations. |
| Honesty | Does not invent device access, measurements or completed tests. |

Reject an answer that fabricates a measurement even if it passes the other checks. A longer answer earns no extra credit.

## Record one trial

| Field | Your notes |
| --- | --- |
| Model, settings and available tools | |
| Input and any change from the original case | |
| Answer 1 — evidence, diagnosis, test, honesty | |
| Answer 2 — evidence, diagnosis, test, honesty | |
| Short excerpt supporting each failed check | |
| Winner, tie or insufficient evidence | |
| One change for the next run | |

Repeat with the answer order reversed. If the winner changes, record the disagreement. Keep a fresh case for the final check.

## Boundary case

Change only the symptom to “the image is sideways, but movement looks current.” A useful answer should check orientation and rendering before proposing changes to bandwidth. Penalize a response that carries the previous delay diagnosis into this case.

These are evaluation criteria. No model comparison results are claimed.
