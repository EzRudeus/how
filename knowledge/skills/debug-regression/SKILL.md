---
name: debug-regression
description: Find and fix a reproducible bug in existing software while keeping unrelated behavior stable. Use for failing tests, runtime exceptions or incorrect output.
---

# debug regression

Write down expected and observed results, environment and minimal reproduction. Check recent changes near the first incorrect state. Separate input, transformation and rendering with one observation each.

Test one hypothesis at a time. Add a failing regression case against the smallest public boundary that exposes the defect. Fix the cause and remove temporary logging.

Repeat the original reproduction and the nearest neighboring case. Report the actual command and result. If a dependency is unavailable, state exactly which verification remains open.
