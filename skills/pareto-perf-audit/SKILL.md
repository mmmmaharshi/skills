---
name: pareto-perf-audit
description: Recurring performance-audit workflow. Use when asked to analyze all algorithmically heavy code paths, determine big-O complexity for every resource class (compute, memory, I/O, ...), take the top 5 offenders with work type/inputs/outputs/constraints/invariants (save rest for later), conduct fresh online SOTA research, propose Pareto-optimal adoption, and use subagents to divide and conquer; then on "implement all in parallel" build everything in parallel with a measured visual results showdown. Triggers: "analyze all algorithmically heavy code paths", "big-O complexity", "top 5 offenders", "Pareto optimal", "SOTA approaches", "implement all in parallel", "visual results showdown".
---

# Pareto performance audit

## Analyze (read-only, parallel)

1. Fan out scouts (subagents, one per subsystem; thoroughness: very thorough). Do not edit code.
2. Map every algorithmically heavy code path. For each, state:
   - Big-O for every resource class involved: compute (worst + typical), memory, I/O (reads/writes/bytes, network calls, round trips, transactions), plus any other relevant class (allocations, GC, serialization, decode, RNG entropy, txn/commit, CPU-while-executing on serverless, backpressure, etc.). Use real constants/input sizes from the code when known.
   - Save the rest for later; don't expand scope.
3. Rank offenders (I/O usually dominates; compute can be noise vs network). Take top 5. For each:
   - Type of work happening (e.g. substring scan, ETL bulk load, NIST battery, indexed range read, render, fan-out, streaming parse, single-txn writes...).
   - Inputs, outputs.
   - Constraints (caps/timeouts/memory limits/platform limits, e.g. serverless CPU-while-executing, 1 GiB, Windows, browser).
   - Invariants that must hold (order, exactness, idempotency, atomicity, fallback, auth, taint, caps, etc.).
4. Fresh SOTA research per offender with online search, current year 2026; prefer primary sources; note when search is unavailable. Fan out one research agent per offender in parallel. Honest about what wasn't measured.
5. Propose Pareto-optimal adoption set: near-zero-cost wins first; explicit trade-offs; what to skip and why; evidence-backed. Keep the rest for later.

## Implement all in parallel

When user says implement all:
- Fire parallel implementers, one scoped unit each; single owner per file/region to avoid conflicts; TDD red->green per slice; keep seam contracts; minimal diffs; no pushing (commit only with permission).
- Verify: lint, strict typecheck, full test suite, build, project gates. Then two-axis code review (Standards + Spec) in parallel; aggregate; fix; re-verify. Commit atomic conventional commits; do NOT push without explicit consent.

## Visual results showdown

At the end, present a visual before/after showdown with measured numbers:
- Reproducible benchmark harness: median of N runs, control-candidate-control, alternating lead arm, anti-DCE guard; synthetic kernels labeled as client-overhead, not network.
- ASCII bar chart table (works when image rendering is unavailable): BEFORE vs AFTER per finding, speedup factor, which side wins; report regressions honestly (e.g. a path can get slower in simple cases yet still be correct); note what was skipped and remaining risk.
- Prefer the project's own bench harness if one exists.

## Evidence bar

No unmeasured claims; note skipped checks; honest negative results; don't weaken tests. (Coding-standards + research honesty apply.)
