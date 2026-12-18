import { pipeline, env, TextStreamer } from "@huggingface/transformers";

env.allowLocalModels = false;
env.useBrowserCache = true;
env.backends.onnx.wasm.numThreads = 1;
let generate;
let progress = -1;
self.onmessage = async ({ data }) => {
  try {
    if (data.type === "load") {
      generate = await pipeline(
        "text-generation",
        "onnx-community/Qwen2.5-0.5B-Instruct",
        {
          device: "wasm",
          dtype: "q8",
          progress_callback(event) {
            if (event.status === "progress" && event.file?.endsWith(".onnx")) {
              const value = Math.floor(event.progress);
              if (Number.isFinite(value) && value !== progress) {
                progress = value;
                self.postMessage({ type: "progress", value });
              }
            }
          },
        },
      );
      self.postMessage({ type: "ready" });
      return;
    }
    const streamer = new TextStreamer(generate.tokenizer, {
      skip_prompt: true,
      skip_special_tokens: true,
      callback_function: (text) => self.postMessage({ type: "chunk", text }),
    });
    const [answer] = await generate(data.messages, {
      max_new_tokens: 256,
      do_sample: false,
      repetition_penalty: 1.1,
      streamer,
    });
    self.postMessage({
      type: "answer",
      text: answer.generated_text.at(-1).content.trim(),
    });
  } catch (err) {
    self.postMessage({
      type: "error",
      message: String(err.message).slice(0, 240),
    });
  }
};
