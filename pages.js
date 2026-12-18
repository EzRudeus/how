// Every route has a complete HTML document. Keep visited views mounted so the
// model worker, chat, editor and lesson state survive same-tab navigation.
const main = document.querySelector("main");
const views = new Map();
const links = document.querySelectorAll("nav a[data-route]");
const description = document.querySelector('meta[name="description"]');
let handlers;
let sequence = 0;

function view(doc) {
  return {
    element: doc.querySelector("[data-page]"),
    title: doc.title,
    description: doc.querySelector('meta[name="description"]').content,
  };
}

export async function go(path, push = true) {
  const id = ++sequence;
  let next = views.get(path);
  if (!next) {
    try {
      const response = await fetch(path);
      if (!response.ok) throw Error("Page unavailable");
      next = view(
        new DOMParser().parseFromString(await response.text(), "text/html"),
      );
      if (next.element?.dataset.page !== path) throw Error("Unexpected page");
    } catch {
      if (id === sequence) location.assign(path);
      return false;
    }
    if (id !== sequence) return false;
    views.set(path, next);
    main.append(next.element);
    handlers[path]();
  }
  for (const page of views.values()) page.element.hidden = page !== next;
  for (const link of links) {
    if (link.pathname === path && !link.classList.contains("logo"))
      link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  document.title = next.title;
  description.content = next.description;
  if (push && location.pathname + location.hash !== path)
    history.pushState(null, "", path);
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
  return true;
}

export function start(routes) {
  handlers = routes;
  const first = view(document);
  const path = first.element.dataset.page;
  views.set(path, first);
  handlers[path]();
  for (const link of links)
    link.addEventListener("click", (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      event.preventDefault();
      go(link.pathname);
    });
  const aliases = {
    "#library": "/library/",
    "#learn": "/learn/",
    "#builder": "/builder/",
    "#ask": "/",
  };
  function restore() {
    const target =
      aliases[location.hash] || location.pathname.replace(/index\.html$/, "");
    if (handlers[target]) {
      if (aliases[location.hash]) history.replaceState(null, "", target);
      go(target, false);
    }
  }
  window.addEventListener("popstate", restore);
  if (aliases[location.hash]) restore();
}
