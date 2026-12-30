# Rudy Fieldwork

Rudy mode combines system tracing, implementation, pull request review, interface design, goal setting and empirical research. The agent reads [SKILL.md](SKILL.md) first and opens only the guides relevant to the task. The installer uses Node.js 18+ and npm. The local tools and workflow guides need no service, API key or running process.

## Install for Codex

```sh
npx --yes github:EzRudeus/how#main install
```

Start a fresh Codex session. Try `$rudy Trace the slowest step in the import flow. Report the evidence before editing.` If a client supports automatic discovery, it can select the skill for technical requests. Installation does not force activation or change the client's permissions.

For a reproducible install, replace the branch after # with a reviewed commit SHA. Running npx executes package code. Review [the installer](bin/rudy.mjs) first. No npm registry login is required.

## Choose the scope

Use these examples from a checkout of this repository. The same arguments work after the npx package spec above.

```sh
node bin/rudy.mjs list
node bin/rudy.mjs install --agent all --dry-run
node bin/rudy.mjs install --agent all
node bin/rudy.mjs check --agent all
node bin/rudy.mjs install --project
node bin/rudy.mjs install --dir ./custom/skills
```

| Agent | User skills | With --project |
| --- | --- | --- |
| codex (default) | ~/.agents/skills | .agents/skills |
| claude | ~/.claude/skills | .claude/skills |
| cursor | ~/.cursor/skills | .cursor/skills |
| copilot | ~/.copilot/skills | .github/skills |
| gemini | ~/.gemini/skills | .gemini/skills |

Each destination gets an rudy folder. Project scope uses the current working directory. Use --dir for another client that reads SKILL.md, or for a legacy Codex installation in ~/.codex/skills. Avoid installing duplicate copies in directories scanned by the same client. Agent discovery and invocation syntax vary by client and version. The installer does not install the agents themselves.

## Update and verify

Run check with the same scope. It compares the bundled files byte for byte and returns a nonzero status for missing or changed files. It does not verify client activation. Identical installs are skipped. A different installation stops the operation before copying. Review differences, then pass --replace to install with a backup beside the skills directory. Each destination is staged independently. Restore by moving the new rudy folder aside and moving the printed backup back to its original location.

## Codex and Claude Code

Use `node bin/rudy.mjs install --agent claude` for Claude Code. Codex and Claude load the same [workflow menu](references/menu.md). Try `$rudy impact review a schema change` or `/rudy trace a failed upload`. Reload the client after installation.

## Fieldwork commands

Run these from your checkout. The installer also puts the runner in the installed skill. It uses Node 18+ and Git. Commands print local JSON and never publish or merge.

| Command | Result |
| --- | --- |
| `node scripts/fieldwork.mjs audit` | Current revision, history sample, test paths, workflows and four phases |
| `node scripts/fieldwork.mjs week` | Seven days of first-parent activity, peak rates and test-path counts |
| `node scripts/fieldwork.mjs gate checks.json` | [Check a candidate](references/verification.md) against a supplied review and three-platform record |
| `node scripts/fieldwork.mjs abba timings.json` | [Compare matched runs](references/measurement.md) |
| `node scripts/fieldwork.mjs eval decisions.json` | [Score held-out decisions](references/evaluation.md) and flag regressions |

Ask `$rudy run the four-phase audit, report only` for the [ten investigations](references/fieldwork.md). Ask `$rudy review this commit against the original bug` for [code review](references/verification.md). Running the inventory alone does not perform interviews, read private logs or create a fleet of agents.

## Try the workflows

- `$rudy Reproduce the desktop hover bug, preserve touch behavior and compare screenshots.`
- `$rudy Compare these prompts with a fixed rubric and held-out examples. Keep the repo read-only.`
- `$rudy Review the release diff and draft a PR. Do not publish.`

See the [routing table](SKILL.md#choose-the-work) for all workflow guides, including the [AI decisions](references/ai-decisions.md), [prompt worksheet](references/prompt-comparison.md) and [architecture checklist](references/architecture-critique.md).

Run npm test to check link integrity, installation, backup handling and error cases in temporary directories. Use npm pack --dry-run to inspect the distribution.

## State diagrams

Run `node scripts/fieldwork.mjs chart graph.json` with an explicit graph like `{"initial":"Idle","edges":[["Idle","Running"],["Running","Done"]],"forbidden":["Cancelled"]}`. Use simple state names. This writes Mermaid text and reports the shortest reachable forbidden path with exit code 1. It checks only the supplied transitions. Model extraction and formal proof require separate tooling.
