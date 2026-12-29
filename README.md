# Overlord

One install combines How, Pro Dev, Quality PR, interface design, goal setting and empirical research. The agent reads [SKILL.md](SKILL.md) first and opens only the guides relevant to the task. The installer uses Node.js 18+ and npm. The skill itself is Markdown and needs no service, API key or running process.

## Install for Codex

```sh
npx --yes github:EzRudeus/how#overlord-installer install
```

Start a fresh Codex session. Try `$overlord Trace the slowest step in the import flow. Report the evidence before editing.` If a client supports automatic discovery, it can select the skill for technical requests. Installation does not force activation or change the client's permissions.

For a reproducible install, replace the branch after # with a reviewed commit SHA. Running npx executes package code. Review [the installer](bin/overlord.mjs) first. No npm registry login is required.

## Choose the scope

Use these examples from a checkout of this repository. The same arguments work after the npx package spec above.

```sh
node bin/overlord.mjs list
node bin/overlord.mjs install --agent all --dry-run
node bin/overlord.mjs install --agent all
node bin/overlord.mjs check --agent all
node bin/overlord.mjs install --project
node bin/overlord.mjs install --dir ./custom/skills
```

| Agent | User skills | With --project |
| --- | --- | --- |
| codex (default) | ~/.agents/skills | .agents/skills |
| claude | ~/.claude/skills | .claude/skills |
| cursor | ~/.cursor/skills | .cursor/skills |
| copilot | ~/.copilot/skills | .github/skills |
| gemini | ~/.gemini/skills | .gemini/skills |

Each destination gets an overlord folder. Project scope uses the current working directory. Use --dir for another client that reads SKILL.md, or for a legacy Codex installation in ~/.codex/skills. Avoid installing duplicate copies in directories scanned by the same client. Agent discovery and invocation syntax vary by client and version. The installer does not install the agents themselves.

## Update and verify

Run check with the same scope. It compares the bundled files byte for byte and returns a nonzero status for missing or changed files. It does not verify client activation. Identical installs are skipped. A different installation stops the operation before copying. Review differences, then pass --replace to install with a backup beside the skills directory. Each destination is staged independently. Restore by moving the new overlord folder aside and moving the printed backup back to its original location.

## Try the workflows

- `$overlord Reproduce the desktop hover bug, preserve touch behavior and compare screenshots.`
- `$overlord Compare these prompts with a fixed rubric and held-out examples. Keep the repo read-only.`
- `$overlord Review the release diff and draft a PR. Do not publish.`

See the [routing table](SKILL.md#choose-the-work) for all thirteen guides, including the [AI decisions](references/ai-decisions.md), [prompt worksheet](references/prompt-comparison.md) and [architecture checklist](references/architecture-critique.md).

Run npm test to check link integrity, installation, backup handling and error cases in temporary directories. Use npm pack --dry-run to inspect the distribution.
