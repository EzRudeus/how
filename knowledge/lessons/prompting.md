# Prompting

## Prompt design

Describe the task, provide relevant context and specify a checkable output. Instead of “teach sorting”, try “Trace merge sort on [4,1,3,2] and show each merge in a table.” Compare outputs on the same inputs and change one instruction at a time.

[Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165)

## Few-shot learning

Demonstrate the desired mapping in the prompt. For sentiment, provide “loved it → positive” and “broken → negative”, then ask for a new label. Include a boundary case. This conditions the response without training new weights.

[Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165)

## Tool-using agents

A model can propose an action, receive an observation and update its next step. A travel assistant might request a schedule, inspect the result and compare routes. Real tools need permission checks, validated arguments and stopping conditions.

[ReAct](https://arxiv.org/abs/2210.03629)

## Program-aided reasoning

Translate a problem into a small program and use an interpreter for exact operations. For example, calculate a total in integer cents. Verify the translation as well as the result. This chat displays code as text and never executes generated programs.

[Program-aided Language Models](https://arxiv.org/abs/2211.10435)
