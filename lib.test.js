import { test } from "node:test";
import assert from "node:assert/strict";
import { library, search } from "./library.js";
import { readFileSync } from "node:fs";
test("lesson search ranks topic names and abbreviations", () => {
  for (const [query, name] of [
    ["what is RAG?", "Retrieval-augmented generation"],
    ["How does AI learn?", "Machine learning"],
    ["Explain binary search", "Binary search"],
    ["How does a transformer work?", "Transformers"],
    ["What are LLMs?", "Language models"],
    ["GPTs", "Language models"],
    ["bfs", "Breadth-first search"],
  ])
    assert.equal(search(query)[0]?.title, name);
  assert.deepEqual(search("favorite pizza toppings"), []);
});
test("apostrophe suffixes do not match unrelated lessons", () => {
  for (const suffix of ["'s", "’s"]) {
    assert.equal(search(`What${suffix} BFS?`)[0]?.title, "Breadth-first search");
    assert.deepEqual(search(`What${suffix} the weather?`), []);
    assert.equal(search(`Dijkstra${suffix} algorithm`)[0]?.title, "Dijkstra’s algorithm");
  }
});

test("each card has a local chapter and a source", () => {
  for (const item of library) {
    const md = readFileSync(
      "knowledge/lessons/" + item.group.toLowerCase().replace(" ", "-") + ".md",
      "utf8",
    );
    assert.ok(md.includes(item.body) && md.includes(item.source[1]));
    assert.equal(new URL(item.source[1]).protocol, "https:");
  }
});

test("generic formatting instructions do not attach an unrelated paper", () => {
  assert.deepEqual(
    search("What is the capital of France? Answer in one word."),
    [],
  );
  assert.equal(
    search("How does an LLM predict the next word?")[0].title,
    "Language models",
  );
});
