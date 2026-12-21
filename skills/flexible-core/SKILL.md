---
name: flexible-core
description: "Refactor a core engine around the variation points of its existing features. Use only when the user calls /flexible-core."
metadata:
  disable-model-invocation: "true"
  opencode/autoinvoke: "false"
---

# Flexible core

Run only when the user calls `/flexible-core`. Survey every existing feature, find the shared core and the real variation axes, then refactor the engine around those seams. Keep all existing behavior unchanged.

## 1. Inventory every existing feature

- List each feature with its entry point, files, and observable behavior: routes, commands, flags, handlers, modes, integrations. Cite `file:line`.
- Count only shipped behavior. No imagined features.
- If the list is large, group by subsystem and still cover every entry point.

## 2. Build the variation matrix

Rows are features. Columns are the steps they share and what differs between them: input, policy, format, storage, limits, output.

- Mark each varying column: fixed, enumerated, data parameter, or open-ended.
- A column with one value is core, not a variation. Do not add an option for it.
- Show the matrix in the reply as evidence.

## 3. Design around real axes

- The core owns the shared flow and invariants.
- Give each varying column with two or more real values one extension point. Pick the smallest form that fits:
  1. Parameter
  2. Lookup table or data
  3. Strategy or adapter
  4. Registry or plugin loader
- Prefer data over subclasses. Keep one way to add a variant.
- Get the user's agreement on the extension points before a large rewrite.

## 4. Refactor in slices

- Add characterization tests or golden cases that pin each feature's behavior first.
- Move one feature at a time onto the core. Delete its old branch and run the project checks. Commit atomic steps.
- Keep behavior and public APIs unchanged. If a public API must change, stop and ask.
- Leave no duplicate path behind.

## 5. Prove the flexibility

- Report before and after: files, functions, and branches needed to add a same-shaped feature.
- Add one temporary feature through the new extension point without editing the core. Run its check. Remove it.
- Stop when every existing feature runs through the core and a new same-shaped feature needs one local edit.

## Guardrails

- Prove every claim empirically: run the check, measure the result, and cite the command and output. A design argument or the word of the agent is not proof.
- Delegate appropriate work to subagents when the harness supports them: read-only inventories per subsystem, disjoint file changes, and independent verification. Keep core design and shared-file edits with one owner.
- Support only the axes found in existing features. Add a new axis only for an agreed next feature.
- If the flexible core grows longer or harder to read than the code it replaces, stop and report it.
