# Rudy Fieldwork

Rudy is a skill for Codex and Claude Code. Use it to understand a project, fix bugs, review changes or check a layout.

[All 38 workflows](#codex-and-claude-code) · [Local tools](#fieldwork-commands)

## Install

You need Node.js 18+ and npm. Run the command for your client, then start a new session.

**Codex**

```sh
npx --yes github:EzRudeus/how#main install
```

**Claude Code**

```sh
npx --yes github:EzRudeus/how#main install --agent claude
```

For a reproducible install, replace the branch after # with a reviewed commit SHA. Running npx executes package code. Review [the installer](bin/rudy.mjs) first. No npm registry login is required.

## Choose the scope

Use these examples from a checkout of this repository. The same arguments work after the npx package spec above.

```sh
node bin/rudy.mjs --help
node bin/rudy.mjs list
node bin/rudy.mjs install --agent all --dry-run
node bin/rudy.mjs install --agent all
node bin/rudy.mjs check --agent all
node bin/rudy.mjs install --agent codex --project
node bin/rudy.mjs install --agent claude --project
node bin/rudy.mjs install --dir ./custom/skills
```

| Agent | User skills | With --project |
| --- | --- | --- |
| codex (default) | ~/.agents/skills | .agents/skills |
| claude | ~/.claude/skills | .claude/skills |
| cursor | ~/.cursor/skills | .cursor/skills |
| copilot | ~/.copilot/skills | .github/skills |
| gemini | ~/.gemini/skills | .gemini/skills |

Each destination gets a rudy folder. Project scope uses the current working directory. Use --dir for another client that reads SKILL.md, or for a legacy Codex installation in ~/.codex/skills. Avoid installing duplicate copies in directories scanned by the same client. Agent discovery and invocation syntax vary by client and version. The installer does not install the agents themselves.

## Update and verify

Run check with the same scope. It compares the bundled files byte for byte and returns a nonzero status for missing or changed files. It does not verify client activation. Identical installs are skipped. A different installation stops the operation before copying. Review differences, then pass --replace to install with a backup beside the skills directory. Each destination is staged independently. Restore by moving the new rudy folder aside and moving the printed backup back to its original location.

## Codex and Claude Code

Type `$rudy` in Codex or `/rudy` in Claude Code, then say what you need. Both use the same [workflow menu](references/menu.md).

### Common requests

These are plain English prompts. Ask for a report if you want to review the findings before making changes.

| Codex | Claude Code | What to expect |
| --- | --- | --- |
| `$rudy unslop code` | `/rudy unslop code` | Report redundant code, weak tests and risky removals. |
| `$rudy alignment` | `/rudy alignment` | Check spacing and layout on phone, tablet and desktop. |
| `$rudy review this diff` | `/rudy review this diff` | Find bugs and missing tests. |
| `$rudy run the four-phase audit, report only` | `/rudy run the four-phase audit, report only` | Run the [ten investigations](references/fieldwork.md) without edits. |

For a fix, be specific. Try `$rudy fix the uneven checkout buttons and verify at 375px and 1280px` or `/rudy remove duplicate validation in the signup form and run its tests`.

### Getting started and writing

| Codex | Claude Code | Use it to |
| --- | --- | --- |
| `$rudy help` | `/rudy help` | Show available workflows |
| `$rudy setup` | `/rudy setup` | Check the installation and project tools |
| `$rudy deliver` | `/rudy deliver` | Build and test a feature |
| `$rudy brief` | `/rudy brief` | Summarize the task and its limits |
| `$rudy plain` | `/rudy plain` | Explain the last answer simply |
| `$rudy trace` | `/rudy trace` | Follow an input through the code |
| `$rudy why` | `/rudy why` | Find out why a decision was made |
| `$rudy teach` | `/rudy teach` | Explain a feature and give me an exercise |
| `$rudy recall` | `/rudy recall` | Recover the last verified project state |
| `$rudy catch-up` | `/rudy catch-up` | Show what changed and what is next |
| `$rudy video-brief` | `/rudy video-brief` | Plan a short video recap |
| `$rudy trail` | `/rudy trail` | Keep a local decision log |
| `$rudy write` | `/rudy write` | Draft a guide |
| `$rudy edit` | `/rudy edit` | Tighten an existing draft |

### Building and debugging

| Codex | Claude Code | Use it to |
| --- | --- | --- |
| `$rudy architecture` | `/rudy architecture` | Compare two designs |
| `$rudy arena` | `/rudy arena` | Compare independent solutions on the same tests |
| `$rudy parallel` | `/rudy parallel` | Split independent work across agents |
| `$rudy challenge` | `/rudy challenge` | Look for evidence against a proposal |
| `$rudy impact` | `/rudy impact` | Find what a change could break |
| `$rudy investigate` | `/rudy investigate` | Test possible causes of a bug |
| `$rudy reframe` | `/rudy reframe` | Find another way to solve the problem |
| `$rudy sharpen` | `/rudy sharpen` | Turn a vague request into acceptance criteria |
| `$rudy red-green` | `/rudy red-green` | Reproduce a bug with a failing test and fix it |
| `$rudy types` | `/rudy types` | Make invalid TypeScript states harder to create |
| `$rudy bot-ui` | `/rudy bot-ui` | Build and test bot interactions |
| `$rudy comments` | `/rudy comments` | Flag comments that add noise |
| `$rudy enforce` | `/rudy enforce` | Turn a recurring rule into a check |
| `$rudy repair` | `/rudy repair` | Prevent a recurring failure |
| `$rudy reflect` | `/rudy reflect` | Compare the plan with the result |
| `$rudy personalize` | `/rudy personalize` | Infer preferences from past decisions |

### Testing and review

| Codex | Claude Code | Use it to |
| --- | --- | --- |
| `$rudy benchmark` | `/rudy benchmark` | Measure speed and memory |
| `$rudy verify-create` | `/rudy verify-create` | Build a checklist for a user journey |
| `$rudy verify-refresh` | `/rudy verify-refresh` | Update checks after a change |
| `$rudy proof-create` | `/rudy proof-create` | Model a rule and check where it can fail |
| `$rudy proof-refresh` | `/rudy proof-refresh` | Recheck a model against current code |
| `$rudy statechart` | `/rudy statechart` | Draw states and transitions |
| `$rudy triage` | `/rudy triage` | Group issues and reproduce bugs |
| `$rudy watch` | `/rudy watch` | Check PR status and reviewer feedback |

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

See the [routing table](SKILL.md#rudy-mode) for all workflow guides, including the [AI decisions](references/ai-decisions.md), [prompt worksheet](references/prompt-comparison.md) and [architecture checklist](references/architecture-critique.md).

Run npm test to check link integrity, installation, backup handling and error cases in temporary directories. Use npm pack --dry-run to inspect the distribution.

## State diagrams

Run `node scripts/fieldwork.mjs chart graph.json` with an explicit graph like `{"initial":"Idle","edges":[["Idle","Running"],["Running","Done"]],"forbidden":["Cancelled"]}`. Use simple state names. This writes Mermaid text and reports the shortest reachable forbidden path with exit code 1. It checks only the supplied transitions. Model extraction and formal proof require separate tooling.
