export const createWorker = () =>
  new Worker(new URL("./tutor.worker.js", import.meta.url), { type: "module" });
