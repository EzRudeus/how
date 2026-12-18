# How — AI Tutor & Prompt Lab

A study and development workspace by Rudeus. Search 41 short lessons, try a quiz, prepare a prompt and export a project brief with reusable developer skills.

## Pages

- `/` opens the tutor and local AI chat.
- `/library/` opens the searchable study notes, sources and subject quizzes.
- `/builder/` opens Prompt Lab and the ZIP exporter.
- `/learn/` opens interactive lessons.

Each URL has an HTML entry point. Navigation keeps the current session in memory so a loaded model and drafts survive page switches. Reloading starts a fresh session.

## Local AI

Study notes use browser-side keyword ranking without a model. The optional Local AI mode loads [Qwen2.5 0.5B Instruct](https://huggingface.co/onnx-community/Qwen2.5-0.5B-Instruct) through Transformers.js and WebAssembly in a worker. The first load requires network access to model and runtime files, roughly 540 MB plus overhead. Browser cache availability varies. Low-memory phones may be unable to run inference. Stop releases the worker.

Messages stay in the page. The model receives your question, up to two previous exchanges and up to two relevant study notes. It has no live search, tools or permanent memory. Study links show context supplied to the model, not proof of its claims. Verify answers before using them.

## Developer kit

Read [knowledge/README.md](knowledge/README.md) for the local lessons, skills and project templates. Download ZIP creates a personalized Markdown kit in your browser. It does not generate a complete application or install any instructions automatically.

## Prompt builder

Enter a goal, choose Explain, Build or Critique, and adjust depth, context and output format. The preview updates as you type. Use **Why it works** to inspect each instruction, then copy the prompt into your preferred model. Stress test provides a second prompt for evaluating and improving the response.

The prompt builder uses local rules and topic matching. It does not call a model, send prompts to a server or persist your input. The AI sampling lesson uses illustrative scores, not a trained model. Other lessons demonstrate binary search and prompt evaluation.

## Development

Use Node 22.12+ and npm. Run `npm ci`, then `npm run dev`. Run `npm test` and `npm run build` before publishing. Serve the generated `dist` folder at the site root.

The Explain and Critique modes were inspired by [poteto/how](https://github.com/poteto/how). This is an independent browser app. The fonts are bundled through Fontsource.
