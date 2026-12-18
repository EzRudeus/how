# How — Prompt Lab

A single-page prompt builder and interactive learning playground by Rudeus.

Enter a goal, choose Explain, Build or Critique, and adjust depth, context and output format. The preview updates as you type. Use **Why it works** to inspect each instruction, then copy the prompt into your preferred model. Stress test provides a second prompt for evaluating and improving the response.

The builder uses local rules and topic matching. It does not call a model, send prompts to a server or persist your input. The AI sampling lesson uses illustrative scores, not a trained model. Other lessons demonstrate binary search and prompt evaluation.

## Development

Use Node 22.12+ and npm. Run `npm ci`, then `npm run dev`. Run `npm test` and `npm run build` before publishing. Serve the generated `dist` folder at the site root.

The Explain and Critique modes were inspired by [poteto/how](https://github.com/poteto/how). This is an independent browser app. The fonts are bundled through Fontsource.
