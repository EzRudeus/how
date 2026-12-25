# Development

## Get a baseline

Read local instructions, relevant source, direct callers, tests and recent changes. Check the working tree for unrelated edits. Trace one real input through the system. For a bug, capture expected and observed behavior on the target revision. For a feature, define a visible success case and an adjacent behavior that must survive.

Verify uncertain behavior against the pinned dependency, primary docs or a minimal reproduction. Rank explanations by the evidence that would distinguish them. If a failure is intermittent, repeat the same case on baseline and branch under comparable conditions.

## Change and verify

- Follow the surrounding design, names and dependency choices. Preserve public behavior outside the request. Avoid speculative rewrites and unrelated cleanup.
- Start with a failing regression when practical. Exercise the fixed path, a boundary and a nearby case that should stay unchanged. Include retries, cancellation and stale responses when the flow is asynchronous.
- Inspect rendered UI at relevant phone and desktop widths. Check keyboard focus, contrast, layout, text overflow, touch targets, loading, empty and error states. Follow the actual click through to its result.
- For speed claims, record workload, device, cold or warm cache and several runs. Compare like with like. Distinguish browser emulation from real hardware.
- Run focused tests before broader lint, types, build and integration checks according to the project. Investigate failures on the original revision. Keep temporary diagnostics out of the final patch. Recheck after edits.
- Review the complete diff for compatibility, unnecessary complexity, sensitive data and accidental artifacts. Apply [contribution checks](contributions.md) for every commit or PR.
- For authorized deployment, verify the target and rollback path, then check the live revision and a representative interaction. Report any gap between local and deployed behavior.

## Example

A phone sends 30 fps but the preview lags. Log capture, delivery and displayed frame counts over the same interval. Measure end-to-end latency with a shared visual clock. If frames arrive promptly but display late, examine the render queue before changing capture resolution. Retest rotation and reconnect on the same device.
