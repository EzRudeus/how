# Sources and limits

These references inform the kit. The examples are original practice cases. They do not establish a universal accuracy gain.

- [How](https://github.com/poteto/how) inspired the pattern of tracing a system before critiquing it. This kit can be used by one agent.
- [OpenAI prompt engineering guide](https://developers.openai.com/api/docs/guides/prompt-engineering) informs the separation of instructions, examples and context.
- [The Prompt Report](https://arxiv.org/abs/2406.06608) surveys prompting techniques. Select a method for a specific failure and evaluate it on the intended task.
- [ReAct](https://arxiv.org/abs/2210.03629) connects decisions with tool observations. In a repo, use the result of a targeted check to choose the next step.
- [Chain-of-Verification](https://arxiv.org/abs/2309.11495) motivates checking draft claims through separate questions. Verification can still fail when evidence is missing.
- [FActScore](https://arxiv.org/abs/2305.14251) motivates splitting long answers into individual factual claims. The review template is a manual adaptation, not a benchmark score.
- [Lost in the Middle](https://arxiv.org/abs/2307.03172) studies how information position affects retrieval in long contexts. Keep task-critical details easy to locate and test on the target model.
