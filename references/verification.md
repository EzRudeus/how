# Independent review and delivery

Use one coordinator to track the objective, priority, owners and verification budget. Keep feature work separate from performance experiments. In authorized parallel work give each builder isolated files or a worktree. For high-risk comparisons use two independent builders and two reviewers if available. Hide competing proposals until each reviewer has recorded a decision. Report actual participants.

Review the live revision against the original requirement. Follow input through state changes to observable output. Try to falsify the strongest assumption. For each blocker provide a file location, reproduction, severity and smallest remedy. Distinguish observations from hypotheses. Recheck fixes in one or two rounds and escalate unresolved tradeoffs. Never present a self-check as independent approval.

Turn repeated defects into mechanical checks. Test invariants at boundaries, introduce an isolated fault to confirm a test detects it and replay races with a deterministic seed. Reserve proof claims for an executed proof checker with explicit assumptions. A skipped job, zero tests, cancelled run or stale revision cannot establish a pass.

Use one integration writer. Keep branches and PRs by default. Group up to three compatible changes, isolate shared core work, validate the exact candidate SHA and check required platforms independently. When three-platform validation is requested, require Windows, Linux and macOS evidence. A failing batch stays out. Bisect independent changes and retest survivors together. Never bypass protections. Recheck the base before merging and verify the resulting revision and rollback path.

For recurring issue work, separate intake from reproduction. Deduplicate reports, determine the owning component, test a reported fix on current upstream and preserve a negative control. Keep public replies and scheduled runs within explicit permission. Prefer a short answer with the failing input, changed behavior and test evidence.

## Candidate record

For a strict release run `node <skill-directory>/scripts/fieldwork.mjs gate /path/to/checks.json` in a clean checkout. Keep the JSON outside the worktree. Use the full HEAD hash for every SHA. The example intentionally fails until real data replaces the values.

```json
{
  "sha":"HEAD_HASH",
  "changes":["regular","regular"],
  "builders":["builder-a","builder-b"],
  "reviewers":["reviewer-a","reviewer-b"],
  "checks":{
    "linux":{"sha":"HEAD_HASH","status":"passed","tests":1},
    "macos":{"sha":"HEAD_HASH","status":"passed","tests":1},
    "windows":{"sha":"HEAD_HASH","status":"passed","tests":1}
  }
}
```

Use ["core"] alone for cross-cutting changes. Exit 1 blocks stale, dirty, empty, oversized or failed submissions. Exit 2 means an execution or input error. Verify the source of every result, participant independence and actual approvals with the hosting service. A local record cannot authenticate a reviewer. When explicitly authorized for a linear queue, use fast-forward only after verifying the remote tip. Otherwise use the repository's PR workflow.
