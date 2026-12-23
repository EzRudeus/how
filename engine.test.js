javascript
import test from "node:test";
import assert from "node:assert/strict";
import {
  build,
  stressTest,
  probabilities,
  searchStep,
  modes,
} from "./engine.js";

test("every mode respects context and asks for a topic-specific check", () => {
  for (const mode in modes) {
    const rows = build({
      idea: "Binary search",
      mode,
      depth: "Advanced",
      format: "Step by step",
      extra: "Use Go",
    });

    assert.ok(rows.some((row) => row[1] === "Use Go"));
    assert.match(rows.flat().join(" "), /sorted/);
  }

  assert.deepEqual(build({ idea: " " }), []);
});

test("temperature redistributes a fixed probability mass", () => {
  assert.ok(probabilities(0.2)[0] > probabilities(2)[0]);

  for (const t of [0.2, 1, 2]) {
    assert.ok(
      Math.abs(probabilities(t).reduce((a, b) => a + b) - 1) < 1e-10
    );
  }
});

test("search terminates for present and absent targets", () => {
  const values = [2, 4, 7, 11, 14, 19, 23, 28, 31];

  for (let t = 0; t <= 32; t++) {
    let state = { lo: 0, hi: values.length - 1 };

    for (let i = 0; i < 6 && !state.done; i++) {
      state = searchStep(values, t, state.lo, state.hi);
    }

    assert.ok(state.done);
    assert.equal(state.mid ?? -1, values.indexOf(t));
  }
});

test("the follow-up tests the user's own constraints", () => {
  const review = stressTest({
    idea: "Make a tool",
    mode: "Build",
    extra: "No network",
  });

  assert.match(review.flat().join(" "), /No network/);
});

test("binary search trees use tree traversal guidance", () => {
  const rows = build({
    idea: "Explain binary search trees",
    mode: "Explain",
    depth: "Beginner",
    format: "Step by step",
    extra: "",
  });

  const focusRow = rows.find(([title]) => title === "Focus");

  assert.ok(focusRow, "Focus section should exist");

  const focus = focusRow[1];

  assert.match(focus, /root/i);
  assert.match(focus, /child/i);

  assert.doesNotMatch(
    focus,
    /middle index|sorted array|indices|must be sorted/i
  );
});

test("tree explanations cover traversal and node relationships", () => {
  const questions = [
    "Explain binary search trees",
    "How does inorder traversal work in a tree?",
  ];

  for (const idea of questions) {
    const rows = build({
      idea,
      mode: "Explain",
      depth: "Beginner",
      format: "Step by step",
      extra: "",
    });

    assert.ok(rows.length > 0);

    const output = rows.flat().join(" ");

    assert.match(output, /tree|node/i);
  }
});

test("BST explanations recognize differently worded tree questions", () => {
  const rows = build({
    idea: "Describe how nodes are connected in a binary search tree",
    mode: "Explain",
    depth: "Beginner",
    format: "Step by step",
    extra: "",
  });

  const output = rows.flat().join(" ");

  assert.match(output, /root/i);
  assert.match(output, /child/i);
});
