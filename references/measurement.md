# Performance experiments

Pick one user action and one lower-is-better metric. Record machine, build flags, inputs, cache state, concurrency, device power mode, revision and run budget. Establish an output oracle first. A faster wrong result fails.

Warm each variant equally. Alternate baseline and candidate in A B B A order for multiple blocks. Keep cold starts separate. Capture durations, allocations, peak memory and hardware counters where available. Log outliers with reasons. Avoid picking the fastest run.

For each metric save JSON rows outside the repository, for example `[[100,80,84,104],[104,85,81,100]]` in milliseconds. Run `node <skill-directory>/scripts/fieldwork.mjs abba timings.json`. It reports arithmetic means and their ratio. Inspect block spread and repeat noisy comparisons before drawing conclusions. Reject regressions outside the preregistered tolerance. A sample is never a production claim.

For delivery counters record the window, first-parent revisions, reverts, changes with actual test coverage, pre-merge failures confirmed and lead time. Count unique changes once. Separate team activity from user outcomes. A commit count alone says nothing about quality.
