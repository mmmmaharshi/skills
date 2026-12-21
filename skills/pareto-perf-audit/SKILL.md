---
name: pareto-perf-audit
description: 'Performance audit of algorithmically heavy code paths. Maps big-O per resource class, ranks the top 5, researches current SOTA, and proposes a Pareto-optimal plan. Runs parallel subagents, then builds and measures a before/after showdown. Use for heavy paths, big-O, top offenders, Pareto, SOTA.'
---

# Pareto performance audit

## Analyze (read-only, parallel)

1. Run one scout subagent per subsystem. Very thorough. Do not edit code.
2. Map each heavy code path. State for each:
   - Big-O per resource class: compute (worst and typical), memory, I/O (bytes, calls, round trips, transactions).
   - Any other class that applies: allocations, GC, serialization, decode, RNG, serverless CPU, backpressure.
   - Real constants and input sizes from the code, when they exist.
   - Do not expand scope.
3. Rank offenders by cost. I/O usually dominates. Take the top 5. For each, state:
   - Work type: substring scan, bulk load, indexed read, render, fan-out, streaming parse, single transaction.
   - Inputs and outputs.
   - Constraints: caps, timeouts, memory, platform limits.
   - Invariants that must hold: order, exactness, idempotency, atomicity, auth, caps.
4. Research current SOTA per offender. Search online for 2026 and prefer primary sources. Run one research agent per offender in parallel. Say when search is unavailable.
5. Propose a Pareto-optimal set. Take near-zero-cost wins first. Name each trade-off and each skip with a reason. Back each with evidence. Keep the rest for later.

## Implement all in parallel

On "implement all":

1. Run one implementer per unit. Give each file or region one owner.
2. Write the failing test first, then make it pass. Keep seam contracts. Keep diffs minimal.
3. Verify: lint, strict typecheck, full tests, build, project gates.
4. Run a bounded review loop in parallel: one read-only reviewer against coding standards, one against the spec. Give each the base SHA, intent, out-of-scope, and checks already run. Require severity `blocker`, `should`, or `nit` per finding. Verify each finding against the code before editing; fix accepted findings, decline the rest with evidence. Allow 3 rounds (5 for security, auth, data loss, or concurrency); stop early when only nits remain. The round cap is not approval. If review fixes grow the diff meaningfully, stop and ask. Then verify again.
5. Commit atomic conventional commits. Do not push without explicit consent.

## Visual results showdown

Present a before and after showdown with measured numbers:

- Harness: median of N runs, control-candidate-control, alternate which side runs first, a guard that stops the compiler dropping the work.
- Label synthetic kernels as client overhead, not network.
- Table: ASCII bars, before and after per finding, speedup factor, winner.
- Report each regression with the case where the path loses.
- Name what you skipped and the remaining risk.
- Use the project's own bench harness when it exists.

## Evidence bar

Make no unmeasured claim. Say what you skipped. Report negative results. Do not weaken tests. Apply the coding standards.
