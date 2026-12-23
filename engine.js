export const modes = {
  Explain: [
    "Teach me the idea using one concrete example. Show how the pieces interact.",
    "A worked example gives you something specific to check against the explanation.",
  ],
  Build: [
    "Propose a minimal working solution. List prerequisites, implement it, and show how to test it.",
    "A small deliverable with a test makes the result easier to verify.",
  ],
  Critique: [
    "Summarize the proposal fairly. Examine assumptions, failure modes and alternatives. Rank fixes by impact.",
    "Separating a summary from criticism helps expose misunderstandings before recommending changes.",
  ],
};

const levels = {
  Beginner:
    "Assume no prior knowledge. Define new terms and connect them to a familiar analogy.",
  Intermediate:
    "Assume I know the basics. Trace an example and explain one important trade-off.",
  Advanced:
    "State assumptions precisely. Justify the method, quantify costs where possible and analyze a counterexample.",
};
const formats = {
  "Step by step":
    "Use numbered steps with a short heading for each. Finish with one takeaway.",
  "Short answer":
    "Use at most 150 words. Lead with the answer and keep one example.",
  "Code walkthrough":
    "Provide a small runnable example in the requested language, or Python by default. Trace one input and show the expected output.",
  "Comparison table":
    "Compare at least two approaches in a table with strengths, limitations and a use case. Recommend one for my situation.",
};

const topics = [
  [
    /\bbinary[\s-]+search[\s-]+trees?\b/i,
    "Trace a search from the root. Compare the target with each node and explain why you follow the left or right child. Show when a missing key stops the search.",
  ],
  [
    /\bbinary search\b/i,
    "Show the low, middle and high indices at each step. Explain why the input must be sorted and what happens when the target is absent.",
  ],
  [
    /\b(sort(ing)?|algorithms?|recursion|graphs?|trees?)\b/i,
    "Trace a tiny input. Count the operations, explain time and space complexity and test an edge case.",
  ],
  [
    /\b(llms?|language models?|next (word|token)|transformers?|tokens?)\b/i,
    "Distinguish tokens from words. Show a toy probability distribution for the next token and explain how sampling affects the result.",
  ],
  [
    /\b(prompts?|prompting)\b/i,
    "Compare a vague prompt with a revised one. Change one instruction at a time and explain how to evaluate the replies.",
  ],
  [
    /\b(neural networks?|machine learning|training|gradient descent)\b/i,
    "Separate training from prediction. Walk through one example, the error signal and a parameter update.",
  ],
  [
    /\b(app|website|dashboard|bot|api|code|function|python|javascript)\b/i,
    "Follow one user action from input to output. Include a failure case and a recovery path.",
  ],
];

export function build({ idea, mode, depth, format, extra }) {
  const subject = idea.trim();
  if (!subject) return [];
  const focus = topics.find(([pattern]) => pattern.test(subject))?.[1];
  const rows = [
    [
      "Task",
      subject,
      "This is your original request. A specific goal gives the model a target and keeps your intent intact.",
    ],
    ["Approach", modes[mode][0], modes[mode][1]],
    [
      "Audience",
      levels[depth],
      "The " +
        depth.toLowerCase() +
        " setting tells the model how much background to assume and how far to go.",
    ],
  ];
  if (extra.trim())
    rows.push([
      "Context",
      extra.trim(),
      "These are your own constraints. Include tools, time limits or examples that affect the answer.",
    ]);
  rows.push(
    [
      "Focus",
      focus ||
        "Use details from my request. State any assumptions and ask one question if a missing detail would materially change the answer.",
      focus
        ? "A topic-specific check makes a generic answer less likely. Check the example against the method described."
        : "An explicit rule for missing information helps prevent a confident guess.",
    ],
    [
      "Output",
      formats[format],
      "The requested format gives you a concrete way to check the response. If instructions compete, simplify your scope.",
    ],
  );
  return rows;
}

export function probabilities(temperature) {
  const weights = [2, 1, 0].map((x) => Math.exp(x / temperature));
  const sum = weights.reduce((a, b) => a + b);
  return weights.map((w) => w / sum);
}

export function searchStep(values, target, lo, hi) {
  if (lo > hi)
    return { done: true, message: "The range is empty. The target is absent." };
  const mid = Math.floor((lo + hi) / 2),
    value = values[mid];
  if (value === target)
    return {
      mid,
      done: true,
      message:
        "Found " + target + " at index " + mid + " (counting from zero).",
    };
  const left = target < value;
  return {
    mid,
    lo: left ? lo : mid + 1,
    hi: left ? mid - 1 : hi,
    message:
      target +
      (left ? " < " : " > ") +
      value +
      ". Next, search the " +
      (left ? "left" : "right") +
      " half.",
  };
}

export function stressTest({ idea, mode, extra }) {
  const checks = {
    Explain:
      "Find a claim that could mislead a beginner. Give a counterexample, then repair the explanation.",
    Build:
      "Trace one successful input and one failure case. Give expected results and a reproducible test. Distinguish actual test results from predictions.",
    Critique:
      "Argue the strongest case against the top criticism. Name the evidence that would change your verdict.",
  };
  return [
    [
      "Follow-up",
      "Review the previous answer to this request independently.\n" +
        idea.trim(),
    ],
    ["Challenge", checks[mode]],
    [
      "Evidence",
      "Check each claim against the original requirements" +
        (extra.trim() ? " and these constraints: " + extra.trim() : ".") +
        "\nIdentify missing evidence. Do not invent sources or test results.",
    ],
    [
      "Revision",
      "List each issue, its impact and a specific correction. Finish with a revised answer that addresses the highest-impact issue.",
    ],
  ];
}
