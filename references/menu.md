# Workflow menu

Use `$rudy <route> <task>` in Codex or `/rudy <route> <task>` in Claude Code. These are modes within one skill. Select the smallest applicable workflow, open linked guides on demand and execute the requested task. For read-only requests return evidence without editing. For actions respect user scope and host permissions. If a capability is missing, give the result of the parts actually performed. Never infer permission from an example.

## Start and communicate

- **help** — list the relevant routes with one example and required inputs. Do not run them.
- **setup** — locate the installed directory and repository instructions. Check Node, Git, test scripts and available integrations. Test the install in a disposable directory before replacing it.
- **deliver** — define the observable finish, follow one user journey, choose implementation steps and run the matching tests. Use [development](development.md).
- **brief** — restate the requested outcome, exclusions and the one assumption most likely to change the result.
- **plain** — explain the previous answer with one concrete example and everyday words.
- **trace** — follow a real input through the entry point, state changes and output. Cite file paths and responsible symbols.
- **why** — use blame, logs and issues to recover the constraint behind a choice. Mark inferred motives.
- **teach** — combine trace and rationale, then give one exercise with a checkable result.
- **recall** — reconstruct the last verified state from permitted notes and Git, separating old claims from current facts.
- **catch-up** — report changes since the last checkpoint, active jobs, unresolved questions and next action.
- **video-brief** — storyboard a short captioned recap using approved local material, redact secrets and render only with available media tools. Verify playback or clearly label a storyboard.
- **trail** — keep a local TSV outside the repository with UTC time, revision, choice, rejected option, evidence, risk and reversal. Redact private data.
- **write** — pick tutorial, procedure, reference or explanation. Put prerequisites before actions, then give the expected result and recovery.
- **edit** — keep facts and meaningful qualifications, cut repeated claims, unsupported superlatives and empty introductions.

## Investigate and build

- **architecture** — sketch public types, ownership, failure modes and module boundaries. Compare against an incremental option using the [architecture guide](architecture-critique.md).
- **arena** — when independent attempts are authorized, give each the same acceptance cases in isolated worktrees. Judge anonymized outcomes, choose a base and retest any combined patch.
- **parallel** — partition independent questions, cap workers to capacity, assign exclusive write scopes and reconcile conflicting evidence. Report uncovered areas.
- **challenge** — try to disprove the premise and reproduce the strongest counterexample. Request independent review only when authorized.
- **impact** — trace static and dynamic consumers, imports, schemas, config, caches and deployments. Identify a rollback and a test per affected boundary.
- **investigate** — for unfamiliar tasks create a sequence of falsifiable probes with a time limit. Update the next probe from evidence.
- **reframe** — state the user problem without the proposed solution, compare two alternatives and identify a decision-changing test.
- **sharpen** — convert vague requirements into an input, expected output, excluded change and stopping rule.
- **red-green** — run a regression against baseline, verify the intended failure, implement the smallest change and rerun controls.
- **types** — model valid states in TypeScript with discriminated unions, narrow unknown data at boundaries and check public declarations. Keep runtime validation for external inputs.
- **bot-ui** — implement idle, submitting, success, retry and disabled states. Keep webhook credentials server-side, restrict access, bound retries and verify with a local receiver before any authorized delivery.
- **comments** — flag misleading or redundant commentary. Preserve attribution, intent, invariants and compiler directives. Confirm the surrounding behavior before editing.
- **enforce** — replace a recurring instruction with a test, type or lint check. Demonstrate the check rejecting a bad input before trimming guidance.
- **repair** — group repeat failures by cause. Add a failing case and choose the narrowest durable guard.
- **reflect** — compare intended and observed results. Keep one transferable lesson and a counterexample, with permission before persisting personal decisions.
- **personalize** — infer preferences from approved decisions, validate on hidden examples and propose edits using [evaluation](evaluation.md).

## Verify and operate

- **benchmark** — review the limiting resource, correctness oracle, build flags, instrumentation, sample order and variance. Use [measurement](measurement.md).
- **verify-create** — map features to control actions, test data, observable results and cleanup. Include one deliberate failure, then replay from clean state.
- **verify-refresh** — compare that map with changed routes, versioned APIs and selectors. Refresh broken probes and distinguish product failures from harness drift.
- **proof-create** — define a small state space, transition relation, invariants and counterexamples. Use an available checker and record assumptions, versions and bounds.
- **proof-refresh** — diff the model against implementation changes. Rerun the checker and inspect unsupported assumptions, missing cases and stale proofs.
- **statechart** — enumerate allowed transitions and terminal states. Use the local graph command for explicit finite graphs. For Lean or TLA+ use an installed toolchain separately and report the exact proof or bounded result.
- **triage** — group reports by symptom, find existing issues and merged changes, rerun the reproduction on current upstream and hand off only actionable cases.
- **watch** — inspect current PR head, required checks and review threads. Recheck after changes, stop at the requested time or approval boundary. Never promise unattended monitoring without an active job.

## Decision principles

Apply these when a tradeoff arises. Explain which principle decided it and which observation could overturn it.

1. Challenge assumptions before optimizing.
2. Validate at the boundary that owns the input.
3. Automate the repeated bottleneck after measuring it.
4. Put recurring constraints into enforceable structure.
5. Compare alternatives including doing nothing.
6. Start with the user's first interaction and final output.
7. Give units, denominator, period and uncertainty for every claim.
8. Fix the cause and preserve a regression case.
9. Derive the smallest invariant from first principles.
10. Keep context focused with short checkpoint notes.
11. Defer expensive computation until needed.
12. Make retries safe and deduplicate writes.
13. Migrate every consumer before retiring an API.
14. Put the important decision first.
15. Use domain terms and represent invalid states explicitly.
16. Continue independent work while waiting for a decision.
17. Measure outcomes separately from activity.
18. Verify the result in the environment that matters.
19. Redesign around constraints when incremental fixes fail.
20. Separate independent work before serializing shared writes.
21. Finish a verifiable unit before stacking dependent changes.
22. Remove unnecessary choices before adding controls.
23. Test observable behavior rather than internal call order.
24. Let types carry invariants and runtime checks protect boundaries.
