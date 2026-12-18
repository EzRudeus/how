import { library, search } from "./library.js";
import { createWorker } from "./tutor.js";

const $ = (id) => document.getElementById(id);
const el = (tag, text) => {
  const n = document.createElement(tag);
  n.textContent = text;
  return n;
};
function button(label, action) {
  const n = el("button", label);
  n.className = "pick";
  n.type = "button";
  n.onclick = action;
  return n;
}
function link(entry) {
  const [label, url] = entry.source;
  const a = el("a", label + " ↗");
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener";
  return a;
}
export function setup(getPrompt) {
  const thread = $("thread"),
    input = $("question");
  let ai = false,
    worker,
    ready = false,
    busy = false,
    history = [],
    current,
    last = "",
    pending = "",
    timer;
  function reveal(n) {
    thread.scrollTop = Math.max(0, n.offsetTop - thread.offsetTop);
  }
  function message(name, text) {
    const box = el("article", "");
    box.append(el("h3", name), el("p", text));
    thread.append(box);
    reveal(box);
    return box;
  }
  function study(entry) {
    const box = message(entry.title, entry.body);
    box.append(link(entry));
    const actions = el("div", "");
    actions.append(
      button("Try a prompt", () =>
        builder(
          "Explain " +
            entry.title +
            " using a worked example. Include one common mistake.",
        ),
      ),
    );
    box.append(actions);
    reveal(box);
  }
  function openTopic(entry) {
    last = "Explain " + entry.title;
    study(entry);
    $("ask").scrollIntoView();
  }
  function welcome() {
    thread.replaceChildren();
    const box = message(
      "Where should we start?",
      "Choose a question or search the library. Switch to Local AI for a conversation about any topic.",
    );
    for (const q of [
      "How does AI learn?",
      "What is RAG?",
      "Explain binary search",
    ]) {
      box.append(
        button(q, () => {
          input.value = q;
          $("askForm").requestSubmit();
        }),
      );
    }
  }
  function list() {
    const query = $("filter").value.trim().toLowerCase();
    const items = library.filter(
      (e) =>
        ($("group").selectedIndex === 0 || e.group === $("group").value) &&
        [e.title, e.keywords, e.body].some((s) =>
          s.toLowerCase().includes(query),
        ),
    );
    $("total").textContent = items.length + " topics";
    $("matches").replaceChildren(
      ...items.map((entry) => button(entry.title, () => openTopic(entry))),
    );
    if (!items.length)
      $("matches").append(el("small", "No match. Try another term."));
    $("matches").scrollTop = 0;
  }
  for (const g of new Set(library.map((e) => e.group)))
    $("group").add(new Option(g, g));
  $("group").onchange = $("filter").oninput = list;
  $("quiz").onclick = () => {
    const pool = library.filter(
      (e) => !$("group").selectedIndex || e.group === $("group").value,
    );
    const options = [];
    while (options.length < 3)
      options.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    const answer = options[Math.floor(Math.random() * 3)];
    const box = message("Which concept fits?", answer.body);
    const result = el("p", "");
    result.role = "status";
    for (const e of options)
      box.append(
        button(e.title, (ev) => {
          ev.currentTarget.disabled = true;
          if (e === answer) {
            result.textContent = "Correct! " + e.title + ". ";
            result.append(link(e));
            for (const btn of box.querySelectorAll("button"))
              btn.disabled = true;
          } else
            result.textContent =
              "Try again. " + e.title + " deals with a different idea.";
        }),
      );
    box.append(result);
    $("ask").scrollIntoView();
  };
  function state(text) {
    $("notes").setAttribute("aria-pressed", !ai);
    $("model").setAttribute("aria-pressed", ai);
    $("install").hidden = !ai || ready;
    $("load").disabled = busy;
    $("stop").hidden = !busy;
    $("send").disabled = busy;
    $("status").textContent =
      text ||
      (!ai
        ? "Study notes · local search"
        : ready
          ? "Local AI · Qwen2.5 0.5B"
          : "Download once to start chatting");
  }
  function stop(reason) {
    clearTimeout(timer);
    worker?.terminate();
    worker = null;
    ready = false;
    busy = false;
    if (current && !current.textContent) current.textContent = "Stopped.";
    current = null;
    state(reason);
  }
  function fail(detail) {
    if (current)
      current.textContent =
        "The model couldn't finish. Your question is still available.";
    if (pending) input.value = pending;
    console.warn(detail);
    stop(
      "AI unavailable. Check your connection and device memory, or use Study notes.",
    );
  }
  function select(value) {
    if (busy && ai !== value) stop();
    ai = value;
    state();
  }
  $("notes").onclick = () => select(false);
  $("model").onclick = () => select(true);
  $("stop").onclick = () => stop("Stopped. Load the model again to resume.");
  $("clear").onclick = () => {
    if (busy) stop();
    history = [];
    last = "";
    pending = "";
    input.value = "";
    welcome();
    state();
  };
  $("load").onclick = () => {
    if (worker || busy) return;
    busy = true;
    state("Preparing model…");
    try {
      worker = createWorker();
    } catch (e) {
      fail(e);
      return;
    }
    worker.onerror = (event) => fail(event.message);
    worker.onmessage = ({ data }) => {
      if (data.type === "error") {
        fail(data.message);
        return;
      }
      if (data.type === "progress") {
        state(
          data.value >= 100
            ? "Starting on your device…"
            : "Loading model · " + data.value + "%",
        );
      }
      if (data.type === "ready") {
        busy = false;
        ready = true;
        state();
        if (input.value.trim()) input.focus();
      }
      if (data.type === "chunk" && current) {
        const follow =
          thread.scrollHeight - thread.scrollTop - thread.clientHeight < 60;
        current.textContent += data.text;
        if (follow) thread.scrollTop = thread.scrollHeight;
      }
      if (data.type === "answer" && current) {
        clearTimeout(timer);
        busy = false;
        current.textContent =
          data.text || "No answer returned. Try a shorter question.";
        if (data.text)
          history = [
            ...history,
            { role: "user", content: pending },
            { role: "assistant", content: data.text },
          ].slice(-4);
        pending = "";
        current = null;
        state();
      }
    };
    worker.postMessage({ type: "load" });
  };
  $("askForm").onsubmit = (ev) => {
    ev.preventDefault();
    const q = input.value.trim();
    if (!q || busy) return;
    if (ai && !ready) {
      state("Load the model, then press Ask How.");
      $("load").focus();
      return;
    }
    const hits = search(q);
    last = q;
    input.value = "";
    message("You", q);
    if (!ai) {
      if (!hits.length) {
        const box = message(
          "No matching note",
          "I can search the study library here. For open-ended questions, enable the optional local model.",
        );
        box.append(
          button("Try Local AI", () => {
            select(true);
            input.value = q;
            $("load").focus();
          }),
        );
        return;
      }
      study(hits[0]);
      if (hits.length > 1) {
        const related = thread.lastChild;
        for (const e of hits.slice(1, 3))
          related.append(button(e.title, () => openTopic(e)));
      }
      return;
    }
    pending = q;
    busy = true;
    state("Generating locally…");
    const box = message("Local AI · verify important claims", "");
    current = box.querySelector("p");
    const context = hits.slice(0, 2);
    if (context.length) {
      box.append(el("small", "Study material supplied to the model"));
      for (const e of context) {
        box.append(el("br", ""), link(e));
      }
    }
    const system =
      "You are How, a helpful tutor. Answer directly and concisely. Give a concrete example when useful. Admit uncertainty. Never invent references. Use the following notes only if relevant.\n" +
      context.map((x) => x.title + " — " + x.body).join("\n");
    worker.postMessage({
      type: "ask",
      messages: [
        { role: "system", content: system },
        ...history,
        { role: "user", content: q },
      ],
    });
    timer = setTimeout(() => fail("Generation timeout"), 180000);
  };
  input.onkeydown = (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      $("askForm").requestSubmit();
    }
  };
  function builder(text) {
    if (!text) {
      input.focus();
      return;
    }
    $("idea").value = text.slice(0, 1600);
    $("idea").dispatchEvent(new Event("input", { bubbles: true }));
    $("showPrompt").click();
    $("builder").scrollIntoView();
  }
  $("useIdea").onclick = () => builder(input.value.trim() || last);
  $("askPrompt").onclick = () => {
    const text = getPrompt();
    if (!text || text.length > input.maxLength) {
      $("kitStatus").textContent =
        "Enter a prompt up to 1,800 characters for chat.";
      return;
    }
    select(true);
    input.value = text;
    $("ask").scrollIntoView();
    input.focus({ preventScroll: true });
  };
  $("download").onclick = async () => {
    if (!getPrompt()) {
      $("kitStatus").textContent = "Enter a project idea first.";
      return;
    }
    try {
      const { download } = await import("./kit.js");
      download($("idea").value, getPrompt());
      $("kitStatus").textContent = "Project kit created.";
    } catch {
      $("kitStatus").textContent = "Download failed. Please try again.";
    }
  };
  welcome();
  list();
  state();
}
