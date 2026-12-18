import "@fontsource/press-start-2p/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-600.css";
import "./style.css";
import {
  build,
  stressTest,
  modes,
  searchStep,
  probabilities,
} from "./engine.js";

const $ = (id) => document.getElementById(id);
import { setup, setupLibrary } from "./desk.js";
import { start, go } from "./pages.js";
function node(tag, text) {
  const el = document.createElement(tag);
  el.textContent = text;
  return el;
}
function options(id, names, select) {
  names.forEach((name) => {
    const btn = node("button", name);
    btn.type = "button";
    btn.onclick = () => select(name);
    $(id).append(btn);
  });
}
function mark(id, selected) {
  for (const btn of $(id).children)
    btn.setAttribute("aria-pressed", btn.textContent === selected);
}
function setupBuilder() {
  const examples = [
    ["How does binary search find a number in a sorted list?", "Explain"],
    [$("idea").defaultValue, "Explain"],
    [
      "Build a JavaScript habit tracker that saves data between visits.",
      "Build",
    ],
  ];
  let mode = "Explain",
    why = false,
    testing = false,
    promptText = "",
    timer;
  function render() {
    const idea = $("idea").value;
    const input = {
      idea,
      mode,
      depth: $("depth").value,
      format: $("format").value,
      extra: $("extra").value,
    };
    const rows = testing && idea.trim() ? stressTest(input) : build(input);
    $("idea").setCustomValidity(idea.trim() ? "" : "Enter your idea first.");
    $("count").textContent = idea.length + " / 1600";
    mark("modes", mode);
    $("showPrompt").setAttribute("aria-pressed", !why);
    $("showWhy").setAttribute("aria-pressed", why);
    $("showTest").setAttribute("aria-pressed", testing);
    const preview = $("preview");
    preview.classList.toggle("why", why);
    preview.replaceChildren();
    if (testing && rows.length)
      preview.append(
        node(
          "p",
          "After you get an answer, paste this follow-up into the same chat. Verify any corrections yourself.",
        ),
      );
    for (const [heading, text, reason] of rows)
      preview.append(node("h3", heading), node("p", why ? reason : text));
    if (!rows.length)
      preview.append(node("p", "Type an idea to start building your prompt."));
    promptText = rows.map(([title, text]) => title + "\n" + text).join("\n\n");
    $("words").textContent = (promptText.match(/\S+/g) || []).length + " words";
    $("copy").disabled = !rows.length;
    $("state").textContent = rows.length ? "Ready" : "Waiting";
    $("copy").textContent = testing ? "Copy follow-up" : "Copy prompt";
  }
  options("modes", Object.keys(modes), (name) => {
    mode = name;
    render();
  });
  $("editor").oninput = render;
  $("editor").onreset = () => {
    mode = "Explain";
    why = false;
    testing = false;
    document.querySelector("details").open = false;
    requestAnimationFrame(render);
  };
  $("editor").onsubmit = (e) => {
    e.preventDefault();
    why = false;
    testing = false;
    render();
    $("state").textContent = "Built";
    if (matchMedia("(max-width:800px)").matches) $("result").scrollIntoView();
    $("showPrompt").focus({ preventScroll: true });
  };
  for (const btn of document.querySelectorAll("[data-example]")) {
    btn.onclick = () => {
      const [text, action] = examples[btn.dataset.example];
      $("idea").value = text;
      mode = action;
      why = false;
      testing = false;
      render();
    };
  }
  $("showPrompt").onclick = () => {
    why = false;
    testing = false;
    render();
  };
  $("showWhy").onclick = () => {
    why = true;
    testing = false;
    render();
  };
  $("showTest").onclick = () => {
    testing = true;
    why = false;
    render();
  };
  $("copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText(promptText);
      $("copy").textContent = "Copied ✓";
      clearTimeout(timer);
      timer = setTimeout(
        () =>
          ($("copy").textContent = testing ? "Copy follow-up" : "Copy prompt"),
        1800,
      );
    } catch {
      const fallback = document.createElement("textarea");
      fallback.readOnly = true;
      fallback.value = promptText;
      fallback.rows = 12;
      $("preview").replaceChildren(fallback);
      fallback.select();
      $("state").textContent = "Selected · copy manually";
    }
  };
  render();

  $("download").onclick = async () => {
    if (!promptText) {
      $("kitStatus").textContent = "Enter a project idea first.";
      return;
    }
    try {
      const { download } = await import("./kit.js");
      download($("idea").value, promptText);
      $("kitStatus").textContent = "Project kit created.";
    } catch {
      $("kitStatus").textContent = "Download failed. Please try again.";
    }
  };

  $("askPrompt").onclick = async () => {
    if (!promptText || promptText.length > 1800) {
      $("kitStatus").textContent =
        "Enter a prompt up to 1,800 characters for chat.";
      return;
    }
    if (!(await go("/"))) return;
    $("model").click();
    $("question").value = promptText;
    $("question").focus();
  };
}
function setupLessons() {
  const lessons = {
    "Binary search"() {
      $("lesson").innerHTML = `<h3>Find a number by halving the search</h3>
    <p>Because the list is sorted, one comparison rules out the middle value and everything on one side. Doubling the list adds at most one comparison in the worst case. That’s O(log n) time.</p>
    <label>Target<select id="target"></select></label><div class="cells" id="cells"></div>
    <output id="trace"></output><button class="step" id="next">Next step →</button><button class="step" id="restart">Restart</button>`;
      const values = [2, 4, 7, 11, 14, 19, 23, 28, 31];
      for (const n of [23, 11, 7, 2, 31, 15])
        $("target").add(new Option(n === 15 ? "15 (absent)" : n, n));
      let lo, hi, step;
      function show() {
        const state = searchStep(values, Number($("target").value), lo, hi);
        $("cells").replaceChildren(
          ...values.map((n, i) => {
            const el = node("span", n);
            el.className =
              i === state.mid ? "mid" : i < lo || i > hi ? "off" : "";
            return el;
          }),
        );
        $("trace").textContent = "Step " + ++step + " · " + state.message;
        $("next").disabled = !!state.done;
        lo = state.lo;
        hi = state.hi;
      }
      function restart() {
        lo = 0;
        hi = values.length - 1;
        step = 0;
        show();
      }
      $("restart").onclick = $("target").onchange = restart;
      $("next").onclick = show;
      restart();
    },
    "AI sampling"() {
      $("lesson").innerHTML = `<h3>What comes after “The cat”?</h3>
    <p>A language model scores possible next tokens. A token can be a word or part of one. Here we use three made-up scores, 2, 1 and 0. Softmax turns them into probabilities by dividing each exp(score / temperature) by their sum.</p>
    <label>Temperature <span id="temp"></span><input type="range" id="slider" min="0.2" max="2" step=".1" value="1"></label>
    <output id="odds"></output><button class="step" id="sample">Sample a token</button><output id="sentence"></output>
    <p>Lower temperatures favor the highest score. Higher temperatures spread probability across more choices. Neither setting guarantees accuracy.</p>`;
      const words = ["sat", "ran", "slept"];
      let odds;
      $("slider").oninput = () => {
        const t = Number($("slider").value);
        $("temp").textContent = t.toFixed(1);
        odds = probabilities(t);
        $("odds").textContent = words
          .map((word, i) => word + " " + (100 * odds[i]).toFixed(1) + "%")
          .join(" · ");
        $("sentence").textContent = "";
      };
      $("slider").oninput();
      $("sample").onclick = () => {
        const r = Math.random();
        $("sentence").textContent =
          "The cat " +
          words[r < odds[0] ? 0 : r < odds[0] + odds[1] ? 1 : 2] +
          ".";
      };
    },
    "Prompt design"() {
      $("lesson").innerHTML = `<h3>Change one instruction at a time</h3>
    <p>Start with a topic. Add an audience, then a testable deliverable. Compare replies in fresh chats with the same model. Run each version more than once because outputs vary.</p>
    <label>Specificity<input type="range" min="0" max="2" id="specific" value="1"></label><output id="revision"></output>
    <p id="reason"></p><button class="step" id="use">Try in builder →</button>`;
      $("specific").oninput = () => {
        const n = Number($("specific").value);
        $("revision").textContent = [
          "Explain recursion.",
          "Explain recursion to a beginner.",
          "Explain recursion to a beginner. Trace factorial(3) in Python and label the base case.",
        ][n];
        $("reason").textContent = [
          "The topic is clear, but the reader and the goal are unknown.",
          "The reader is clear. How would you test whether the explanation works?",
          "Check that the result is 6, the calls terminate and the base case is identified.",
        ][n];
      };
      $("specific").oninput();
      $("use").onclick = async () => {
        if (!(await go("/builder/"))) return;
        $("editor").reset();
        $("idea").value = $("revision").textContent;

        $("idea").focus({ preventScroll: true });
      };
    },
  };
  function teach(name) {
    mark("topics", name);
    lessons[name]();
  }
  options("topics", Object.keys(lessons), teach);
  teach("Binary search");
}
start({
  "/": setup,
  "/library/": setupLibrary,
  "/builder/": setupBuilder,
  "/learn/": setupLessons,
});
