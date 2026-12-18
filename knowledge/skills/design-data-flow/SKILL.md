---
name: design-data-flow
description: Design storage and API behavior for a feature that reads or writes persistent data. Use for schema changes, validation and integration work.
---

# design data flow

Trace one example record from input through validation, storage and rendering. Document who owns it and who can read or modify it. Distinguish optional fields from missing or invalid values.

Choose the simplest durable store compatible with the brief. For server writes validate and authorize on the server. Keep credentials outside client bundles. Plan reversible migrations for existing records.

Test a successful write, a rejected write, a duplicate retry and a stale update. Confirm that failure leaves the previous data intact. Report any untested migration separately.
