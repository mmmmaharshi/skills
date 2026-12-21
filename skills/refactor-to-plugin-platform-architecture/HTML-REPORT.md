# HTML report format

Render the design review as one HTML file in the OS temp directory. Nothing lands in the repo. Use this guide when a skill asks you to write an HTML report.

Write to `<tmpdir>/plugin-platform-report-<timestamp>.html`. Resolve the temp dir from `$TMPDIR`, falling back to `/tmp` (or `%TEMP%` on Windows). Each run gets a fresh file.

Open it for the user (`xdg-open <path>` on Linux, `open <path>` on macOS, `start <path>` on Windows) and tell them the absolute path.

Tailwind and Mermaid both come from CDNs. Mix them: Mermaid handles graph-shaped visuals reliably; hand-built divs and inline SVG handle editorial visuals (mass diagrams, cross-sections, collapse animations). Every variation point gets a before/after visualisation. Escape source text. Mask secrets.

## Scaffold

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Plugin platform review for {{repo name}}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script type="module">
      import mermaid from "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs";
      mermaid.initialize({ startOnLoad: true, theme: "neutral", securityLevel: "loose" });
    </script>
    <style>
      /* small custom layer for visual conventions Tailwind does not cover:
         dashed extension points, bold plugin boundaries, risky edges */
      .seam { stroke-dasharray: 4 4; }
      .leak { stroke: #dc2626; }
      .plugin-edge { stroke: #4f46e5; stroke-width: 2px; }
      .core { background: linear-gradient(135deg, #0f172a, #1e293b); }
    </style>
  </head>
  <body class="bg-stone-50 text-slate-900 font-sans">
    <main class="max-w-5xl mx-auto px-6 py-12 space-y-12">
      <header>...</header>
      <section id="decision" class="space-y-6">...</section>
      <section id="plugin-platform" class="space-y-8">...</section>
      <section id="variation-points" class="space-y-10">...</section>
      <section id="alternatives-risks" class="space-y-8">...</section>
      <section id="migration" class="space-y-6">...</section>
      <section id="top-recommendation">...</section>
    </main>
  </body>
</html>
```

## Header

Show the repo name, date, base commit SHA, and a compact legend. No introduction paragraph.

Legend convention:

- solid box = core
- dashed line = extension point or seam
- indigo edge = plugin edge
- red edge = leakage or coupling risk
- dark box = deep core or plugin contract boundary

## Decision block

Start with the decision summary. Include the problem, recommended design, expected change amplification before and after, risks, and open questions. Keep this section short enough to scan without scrolling far.

## Variation-point card

The diagrams carry the weight. Prose is sparse, plain, and uses our vocabulary.

Each extension point choice is one `<article>`:

- **Title**: short, names the change (e.g. "Pull message formatting behind a plugin contract").
- **Badge row**: recommendation strength (`Strong` = emerald, `Worth exploring` = amber, `Speculative` = slate), plus the chosen mechanism (`parameter`, `table`, `strategy`, `registry`).
- **Files**: monospaced list, `font-mono text-sm`.
- **Before / After diagram**: the centrepiece. Two columns, side by side.
- **Problem**: one sentence. What hurts.
- **Solution**: one sentence. What changes.
- **Wins**: bullets, ≤ 6 words each, e.g. "One plugin contract", "Core branch removed", "New variant touches one file".
- **ADR callout** (if applicable): one line in an amber-tinted box.

No paragraphs of explanation. If the diagram needs a paragraph to be understood, redraw the diagram.

## Diagram patterns

Pick the pattern that fits the point. Mix them. Do not make every diagram look the same.

### Mermaid graph

Use a Mermaid `flowchart`, graph, or sequence diagram when relationships are graph-shaped: current call flow, feature dependencies, core-to-plugin registration, before/after dependency shape. Wrap it in a Tailwind-styled card. Colour leakage edges red and the core dark. Sequence diagrams work well for "before: many branches; after: one contract boundary."

### Hand-built boxes and arrows

Use HTML boxes and inline SVG arrows when Mermaid's layout fights the visual. Show the core as one block. Show extension points on its edge. Show plugins or variants outside the boundary, each connected through the contract.

### Cross-section

Use stacked horizontal bands (`h-12 border-l-4`) for layered flow. Before: many repeated conditional branches. After: one core flow with a dashed extension point and plugins attached.

### Mass diagram

Use two rectangles per module: interface surface area and implementation. Before: the core interface is nearly as wide as the implementation. After: a small plugin contract sits over a deep core.

### Call-graph collapse

Before: a tree of feature-specific branches. After: the same tree collapsed into one core flow, with the old branches shown faded inside or beside plugins.

## Style guidance

- Lean editorial, not corporate dashboard. Generous whitespace. Serif headings work well with stone and slate.
- Colour sparingly: one accent (indigo or emerald), red for leakage or coupling risk, amber for warnings.
- Keep diagrams about 320px tall so before/after sits side by side without scrolling.
- Use `text-xs uppercase tracking-wider` for labels inside diagrams so they read as schematics, not UI.
- The only scripts are the Tailwind CDN and Mermaid ESM import. The report is otherwise static: no app code, no interactivity beyond Mermaid's own rendering.

## Top recommendation section

One larger card. Recommended design name, one sentence on why, and an anchor link to its card in the report.

## Tone and vocabulary

Use plain English, concise. Use our terms exactly: plugin platform architecture, core, plugin contract, plugin, extension point, seam, registry, binding time, variation point, feature model, change amplification, C4 context/container/component/code. Do not drift into generic "component", "service", or "API" for the architecture unless it is C4 diagram-level terminology.

Useful phrasings:

- "One core flow, one plugin contract, five variants."
- "The `formatMessage` branch leaks into every handler."
- "Deepen the core: plugins supply the rule, core owns the lifecycle."
- "Two plugins justify the extension point: one built-in, one test double."

Wins bullets name the gain in our terms: "less change amplification", "one extension point", "core no longer branches by variant", "new plugin touches one file". Do not write "easier to maintain" or "cleaner code".

No hedging, no throat-clearing, no "it's worth noting that". If a sentence could be a bullet, make it a bullet. If a bullet could be cut, cut it. For extra detail use collapsible `<details>` blocks.

## Migration and evidence sections

Keep the same plain visual language for characterization tests, migration slices, and evidence. Put file:line references in monospace. Show commands and measured change-amplification numbers in small tables. Mark unresolved risks with amber callouts.
