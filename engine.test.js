test("binary search trees use tree traversal guidance", () => {
  const rows = build({
    idea: "Explain binary search trees",
    mode: "Explain",
    depth: "Beginner",
    format: "Step by step",
    extra: "",
  });

  const focus = rows.find(([title]) => title === "Focus")[1];

  assert.match(focus, /root/i);
  assert.match(focus, /child/i);
  assert.doesNotMatch(focus, /middle index|sorted array/i);
});
