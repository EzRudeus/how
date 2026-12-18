import { zipSync, strToU8 } from "fflate";
const files = import.meta.glob("./knowledge/**/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});
export function download(idea, prompt) {
  const zip = {};
  for (const [path, text] of Object.entries(files)) {
    const file = path.replace("./knowledge/", "").replace(/^templates\//, "");
    zip[file] = strToU8(text);
  }
  zip["PROJECT.md"] = strToU8(
    "# Project brief\n\n" + idea + "\n\n## Working prompt\n\n" + prompt + "\n",
  );
  const url = URL.createObjectURL(
    new Blob([zipSync(zip)], { type: "application/zip" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = "how-project-kit.zip";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
