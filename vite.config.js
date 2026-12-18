import { defineConfig } from "vite";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const pages = {
  "/": [
    "Ask How — AI Tutor",
    "Ask questions using local study notes or run a small AI tutor on your device.",
  ],
  "/library/": [
    "Study Library — How",
    "Explore sourced notes and quizzes on AI, algorithms, machine learning and prompting.",
  ],
  "/builder/": [
    "Prompt Lab — How",
    "Build and refine a prompt, then export your developer kit.",
  ],
  "/learn/": [
    "Learn — How",
    "Try interactive lessons in binary search, AI sampling and prompt design.",
  ],
};

export default defineConfig({
  appType: "mpa",
  build: {
    rollupOptions: {
      input: Object.keys(pages).map((path) =>
        resolve("." + path + "index.html"),
      ),
    },
  },
  plugins: [
    {
      name: "how-page-layout",
      transformIndexHtml: {
        order: "pre",
        handler(html, ctx) {
          const route = ctx.path.replace(/index\.html$/, "");
          const [title, description] = pages[route];
          return readFileSync("shell.html", "utf8")
            .replace("PAGE_TITLE", title)
            .replace("PAGE_DESCRIPTION", description)
            .replace(
              'data-route href="' + route + '"',
              'data-route aria-current="page" href="' + route + '"',
            )
            .replace("<!-- page -->", () => html);
        },
      },
    },
  ],
});
