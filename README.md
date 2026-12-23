# How

A text-only prompt kit for getting a new agent up to speed in a Git repository. Replace the brackets and paste this into your agent.

> Read the repository instructions and check the current revision and local changes. I want [outcome]. Trace [example] through the relevant files. Tell me what you verified, what could break, and the smallest change that meets [acceptance criteria]. Stay within [scope]. Start with a read-only review.

## Pick a task

| I need to… | Start here |
| --- | --- |
| Understand an unfamiliar repo or trace a bug | [Repository handoff](references/repository.md) |
| Turn a rough idea into a precise prompt | [Prompt workshop](references/prompts.md) |
| Review architecture and diagnose bottlenecks | [Architecture critique](references/architecture-critique.md) |
| Challenge a plan, check research or compare answers | [Review and evaluation](references/review.md) |
| Run a side-by-side prompt trial | [Comparison worksheet](references/prompt-comparison.md) |
| Turn a repeatable task into a skill | [Skill builder](references/skills.md) |

## Use with an agent

Point your agent at [SKILL.md](SKILL.md). For Codex, put SKILL.md and the references folder in ~/.codex/skills/how/ and start a new session.

Try **$how improve this brief — make search work when users leave out hyphens.**

The kit is plain Markdown. It needs no server, package installation or API key of its own. You supply the agent. [Sources](references/sources.md) explain the techniques behind the prompts.
