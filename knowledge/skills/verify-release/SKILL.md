---
name: verify-release
description: Prepare a web project for a requested release or verify a deployment. Use for production build, smoke test and rollback planning.
---

# verify release

Read package scripts, runtime constraints and deployment target. Build from the lockfile and confirm required public settings are present without printing secret values.

Exercise the production artifact. Verify deep links, asset status, keyboard navigation, loading states and a representative mobile layout. Compare cold and warm requests separately.

Check the intended branch and the diff for generated files and credentials. Publish only within the requested scope. Record the deploy identifier, a rollback target and the live checks that passed.
