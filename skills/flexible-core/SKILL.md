---
name: flexible-core
description: "Run commonality and variability analysis over every existing feature, model its variation points and binding times, then apply preparatory refactoring in behavior-preserving slices until features extend the core through seams. Measure change amplification and guard it with an architecture fitness function. Use only when the user calls /flexible-core."
metadata:
  disable-model-invocation: "true"
  opencode/autoinvoke: "false"
---

# Flexible core

Run only when the user calls `/flexible-core`. Apply commonality and variability analysis to every shipped feature, model the variation points, and refactor until each feature extends the core through a seam. Keep existing behavior unchanged and measure the result.

## 1. Inventory every existing feature

- List each feature with its entry point, files, and observable behavior. Cite `file:line`.
- Count only shipped behavior. No imagined features.
- Group by subsystem if the list is large.

## 2. Run CVA and build a feature model

Rows are features. Columns are shared steps and varying steps: input, policy, format, storage, limits, output.

- Mark each column: core, enumerated, data parameter, or open-ended.
- Mark features mandatory, optional, or alternative, and record requires and excludes constraints.
- A column with one value is core, not a variation.
- Record the binding time of each variation point.
- Show the feature model and variation matrix as evidence.

## 3. Place variation points at seams

- The core owns the shared flow and invariants.
- Each varying column with two or more real values gets one variation point at a seam. Pick the smallest mechanism: parameter, lookup table, strategy or adapter, then registry.
- Prefer data over subclasses. Keep one way to add a variant.
- Get the user's agreement before a large rewrite.

## 4. Refactor in preparatory slices

- Add characterization tests or golden master cases for each feature entry point first. Mask nondeterminism.
- Keep two hats: the behavior-preserving preparatory refactor is one commit, the feature change is another.
- Move one feature at a time through a seam. Use branch by abstraction, or strangler fig where a routing boundary exists. Delete the old path.
- Use parallel change for a public API transition.
- Commit atomic steps and run checks after each.

## 5. Prove the flexibility empirically

- Report change amplification before and after: files, functions, and branches needed for a same-shaped feature. Cite the commands and numbers.
- Add one temporary feature through the variation point without editing the core. Run its check. Remove it.
- When practical, keep that check as an architecture fitness function.
- Stop when every feature runs through the core, its constraints hold, and a new same-shaped feature is one local edit.

## Guardrails

- Prove every claim empirically: run the check, cite the command and output. A design argument is not proof.
- Delegate appropriate work to subagents: read-only inventories per subsystem, disjoint file changes, independent verification. Keep one owner per shared file.
- Support only axes found in existing features.
- Do not force unlike features into one core.
- If the core grows longer or harder to read than the code it replaces, stop and report it.
