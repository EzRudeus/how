# Fieldwork • repository audit

Start in the requested repository. Run `node <skill-directory>/scripts/fieldwork.mjs audit` to inventory the revision, tracked paths, test candidates and CI files. Check nested workspaces separately. Test paths are a heuristic. Read the actual runner configuration. Mark each step measured, blocked with reason, or out of scope. Finish each phase with its evidence before relying on it. Default to a read-only report. Changes, publication and scheduling each need matching authority.

## A • History

01. Inventory permitted clients, devices and actual retention settings. Compare the oldest observable session with the requested horizon (six months for a full audit). Git history cannot establish session retention. Report missing machines and propose reversible settings with disk and privacy implications. Wait for approval before changing retention. Keep raw logs local and exclude private prompts, credentials and sensitive paths.

## B • Evidence

02. COMPUTE WINS — separate CPU saturation, memory pressure, disk and queueing. Record workload, worker count, elapsed time, CPU seconds, peak resident memory and failures. Bound concurrency using available memory and stop adding workers when throughput drops.

03. TOOL CALL WINS — group calls by operation. Sum wall-clock waits as the union of overlapping intervals. Report per-call median and p95, total blocked time and retries. Compare batching, incremental reads and reuse against stale output and larger payloads. Test 10× as a hypothesis.

05. Reproduce recurring failures with [evaluation cases](evaluation.md). Preserve a failing baseline, a successful control and a held-out set. Use permitted logs only. If evidence is missing, request the minimum redacted input or report the gap.

## C • Code

04. 10WH — profile startup, rendering, network, database, memory and background work independently. Locate the dominant wait and try to disprove the proposed cause. Use [measurement](measurement.md). Stress large accounts, low-end devices, slow connections and dropped requests. In long interactive searches report progress at agreed checkpoints, including unsuccessful experiments.

06. Redundancy audit stays read-only. Build a sourced catalog where research is authorized. Track every source and test path read in full. Look for tests that always pass, empty forwarding layers, repetitive comments, obsolete compatibility, impossible branches and repeated behavior. Challenge each finding against dynamic callers, consumers, config, entry points, builds and public contracts. Union overlapping lines per file. Return evidence, removable line counts, confidence, risk and bugs separately. State exactly what remains unread.

07. Cost — trace repeated queries, unused columns, cache misses, log volume and idle jobs. Separate latency from provider charges. Challenge each idea before implementation. With authorization, isolate one change per worktree and PR. Recheck after each pass. Stop after two consecutive passes with no worthwhile result or at the agreed budget.

## D • Maintenance

08. Use [triage](project-goals.md) in batches of at most 30 items. Protect the seven-day maintainer window. Present totals, up to 20 examples including low confidence cases, and three sample replies before asking for closure approval. Recheck live activity immediately before each action.

09. Record suite time and CI critical path separately. Repeat ten times with identical inputs and log seeds. Inspect 30 days of failures and preserve regression-catching checks. Classify keep, trim or delete with fault evidence. Show the deletion list for approval, then measure one cleanup PR against the baseline.

10. CI Win — target 2× and explore 4×. Compare caching, shards, queue delay and runner minutes. Include changes in billed time and 30-day extrapolation with stated workload and rates. Evaluate alternate providers only when relevant. Require approval for spending or auto-merge.

## Handback

Use the exact label at the top of each applicable PR. Rank by measured impact then lower risk. Return one row per change with PR or local revision, label, baseline, result, units, impact and risk (high, medium or low), validation, rollback and open approvals. Track CI and reviews separately. Never close, delete, migrate, change auth, billing or user data without authorization.
