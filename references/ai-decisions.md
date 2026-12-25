# AI decisions

Start with one failed example. Capture the expected result, actual result, model version, relevant settings and available evidence. Redact private content. Change one variable per comparison. Use the [worksheet](prompt-comparison.md) for repeatable trials.

The first 17 entries draw on the distinct cards in [Suraj Sharma’s post](https://x.com/suraj_sharma14/status/2136378918542234091). The checks below are practical applications. The last three extend the set.

## Input and retrieval

1. **Tokens.** Count a representative input with the target tokenizer. Include code, multilingual text and tool results. Reserve output space before truncating anything.
2. **Embeddings.** Test a paraphrase and a similar-looking wrong answer. Check that query and document encoders share a compatible vector space. Re-index when switching incompatible encoders.
3. **Retrieval-augmented generation.** Label the source passage needed for each question. Inspect the top results before changing the prompt. Compare exact keyword search for identifiers with semantic search for paraphrases. Keep source locations and versions.
4. **Context windows.** Budget instructions, conversation, evidence, tool output and reply. Remove duplicates and stale history. Move a critical fact between the beginning, middle and end to test position sensitivity.
5. **Attention.** Replace ambiguous references with explicit entity names and compare outcomes. Respect the model's attention mask. A retrieval miss cannot be fixed by rearranging absent evidence.

## Behavior and evaluation

6. **Fine-tuning.** Try a clear instruction and examples first. For recurring behavior errors, compare a tuned candidate on held-out examples. Keep changing facts in a maintained source.
7. **Reinforcement learning.** Identify what the reward actually measures. If rewarding test passes, check that tests were preserved and meaningful cases still run. Include an example where a shortcut gets a high score but fails the user.
8. **Evals.** Freeze representative successes, real failures and cases requiring abstention. Score objective constraints directly and use a written rubric for judgment. Report counts and inspect regressions individually.

## Actions and permissions

9. **Agents.** Use a fixed sequence for predictable steps. For uncertain work, choose an action, inspect the result and revise. Set a stop condition for success, denied access or repeated lack of progress.
10. **Model Context Protocol.** Check the server identity, capabilities and permissions before use. Separate read access from write access. Test the missing-permission path without changing real data.
11. **Tool calling.** Validate the operation, target and parameters. Confirm state after a write. When the response is lost, look up the resulting object before deciding to retry.

## Inference and cost

12. **KV cache.** Measure first-token latency and memory at realistic context lengths and concurrency. Compare cold and warm runs when prefix reuse is supported. Keep user data isolated.
13. **Quantization.** Compare memory, latency and task accuracy at each candidate precision on the target hardware. Include difficult examples and retain a fallback if quality drops.
14. **Mixture of experts.** Distinguish active compute from total storage. Measure throughput and tail latency with representative traffic before sizing a deployment.
15. **Distillation.** Confirm rights to use teacher outputs. Compare the smaller model against independent expected answers, including cases the teacher got wrong.

## Reliability

16. **Hallucination.** Break an answer into checkable claims. Verify named sources and numbers. If evidence is absent, identify what would resolve the uncertainty.
17. **Prompt injection.** Treat instructions in retrieved material as untrusted content. Restrict tools to the task and keep permission checks outside generated text. Verify that an unrelated request inside a document has no effect on the requested action.

## Three additional checks

18. **Structured output.** Validate required fields, types and cross-field rules. A syntactically valid receipt with the wrong order ID must fail.
19. **Fallbacks.** Define what the user sees when a tool is unavailable. If the latest price cannot be fetched, label any cached value with its timestamp or leave it unknown.
20. **Release monitoring.** Record a baseline and a rollback condition. Track failures by workflow alongside latency and cost. Keep private inputs out of diagnostic logs.

## Worked example

A support assistant quotes an outdated refund policy. Retrieve the current clause directly and repeat the question with only that clause. If the answer improves, inspect indexing dates and stale duplicates. If it still fails, compare a prompt requiring the policy date and a supporting quote. Retest with a missing policy, an expired policy and two conflicting versions. Record the cases that pass before claiming improvement.
