---
name: refactor-to-plugin-platform-architecture
description: Design a plugin platform architecture from an engine's existing features. Trigger this if the user says '/refactor-to-plugin-platform-architecture'.
metadata:
  disable-model-invocation: "true"
  opencode/autoinvoke: "false"
---

# Flexible core

Run only when the user calls `/refactor-to-plugin-platform-architecture`. Design a plugin platform architecture from every shipped feature: apply commonality and variability analysis, define a stable core, plugin contracts, and extension points at seams, and publish the design as a self-contained HTML report. Do not edit code before explicit approval. After approval, implement in a fresh worktree and prove the result empirically.

## 1. Inventory every existing feature (read-only)

- List each feature with its entry point, files, and observable behavior. Cite `file:line`.
- Count only shipped behavior. No imagined features.
- Group by subsystem if the list is large.

## 2. Run CVA and build a feature model

Rows are features. Columns are shared steps and varying steps: input, policy, format, storage, limits, output.

- Mark each column: core, enumerated, data parameter, or open-ended.
- Mark features mandatory, optional, or alternative; record requires and excludes constraints.
- A column with one value is core, not a variation.
- Record the binding time of each variation point.
- Show the feature model and variation matrix in the report as evidence.

## 3. Design the plugin platform

- The core owns the shared flow and invariants. Features become plugins or built-in variants that implement the same plugin contract.
- Each varying column with two or more real values gets one extension point at a seam. Pick the smallest mechanism: parameter, lookup table, strategy or adapter, then registry.
- Use a plugin registry only for an open-ended set. The registry resolves plugins by contract; built-ins go through the same path, with no special-case core branches.
- Prefer data over subclasses. Keep one way to add a variant.
- For every decision, record the question, options, criteria, and the winning option (design rationale).

## 4. Write the HTML design report

Write a single HTML file to the OS temp directory: `<tmpdir>/plugin-platform-report-<timestamp>.html`, resolving `$TMPDIR`, `/tmp`, or `%TEMP%`. Nothing lands in the repo. Open it for the user (`xdg-open`, `open`, or `start`) and tell them the absolute path.

Tailwind and Mermaid load from CDNs. Mermaid handles graph-shaped visuals (feature dependencies, call flow, plugin registry edges); hand-built divs and inline SVG handle before/after visuals, cross-sections, and collapse diagrams. Every variation point gets a before/after visualisation. Escape source text. Mask secrets.

The report includes:

- Header: repo name, date, base commit SHA, compact legend. No intro paragraph.
- Decision block: problem, recommended design, expected change amplification before and after, risks, open questions.
- Feature inventory and feature model with variation matrix.
- Plugin platform map: C4 context, container, and component diagrams; core responsibilities; plugin contract; extension points; registry; lifecycle; binding time.
- Variation-point cards: files, problem, solution, wins, strength badge (`Strong`, `Worth exploring`, `Speculative`), mechanism badge, before/after diagram, ADR conflict callout when relevant.
- Alternatives and design rationale (question, options, criteria, winner).
- Risks, sensitivity points, and trade-off points.
- Characterization test plan per entry point.
- Migration slices: preparatory refactor, feature move, old-path deletion, rollback.
- Commands and numbers behind claims; file:line references.

Keep prose sparse. Use our vocabulary exactly and do not drift into generic "component" or "service" for the architecture. If a diagram needs a paragraph to explain it, redraw it.

See [HTML-REPORT.md](HTML-REPORT.md) for the scaffold, diagram patterns, and style guidance.

## 5. Stop at the approval gate

- Give the report path and ask one question: approve this design and start implementation in a new worktree?
- Make no code edits, commits, or worktree changes before explicit approval.
- If the user requests changes, update the report and ask again.
- Record approval: who, when, scope, base SHA, report path. Mark the ADR accepted.
- If the base branch moved before approval, refresh stale parts and re-confirm.

## 6. Implement in a fresh worktree (after approval only)

- Fetch and create a new worktree and branch from the approved commit. Never modify the user's checkout or dirty files.
- Add characterization tests or golden master cases for each feature entry point first. Mask nondeterminism.
- Keep two hats: behavior-preserving preparatory refactor in one commit, feature change in another.
- Move one feature at a time onto the plugin contract through its extension point. Use branch by abstraction, or strangler fig where a routing boundary exists. Use parallel change for a public API transition. Delete the old path.
- Commit atomic steps and run checks after each.
- If the code disproves the report, stop and re-report instead of improvising.

## 7. Prove the flexibility empirically

- Measure change amplification before and after: files, functions, and branches needed for a same-shaped feature. Cite commands and outputs.
- Add one temporary plugin through the extension point without editing the core. Run its check. Remove it.
- When practical, keep that check as an architecture fitness function.
- Stop when every feature runs through the core, constraints hold, and a new same-shaped feature is one local edit.

## Guardrails

- Prove every claim empirically: run the check, cite the command and output. A design argument is not proof.
- Delegate appropriate work to subagents when supported: read-only inventories per subsystem, report evidence gathering, independent verification. Keep one owner per shared file and for the report.
- Support only axes found in existing features. Do not force unlike features into one core.
- Do not build a plugin runtime or registry for a closed set of variants; a parameter, table, or strategy is enough.
- If the core grows longer or harder to read than the code it replaces, stop and report it.
