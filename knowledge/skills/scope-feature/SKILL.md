---
name: scope-feature
description: Turn a rough product idea into a testable first release. Use before implementing a new project or a feature whose acceptance criteria are unclear.
---

# scope feature

Read the project brief and identify the primary user, their first action and the observable outcome. Inspect existing routes and data ownership before suggesting a stack. Record only decisions that affect implementation.

Write a happy path and a failure path in Given / When / Then form. For a tracker, include the first empty view, the first saved item and a refresh. Specify whether refresh should preserve data.

Choose a small end-to-end slice through UI, data and tests. Name the files you expect to change. Keep optional infrastructure out of the first slice unless the brief requires it.
