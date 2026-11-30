---
name: dream-big
description: Define a falsifiable end-state and work back to a 10x path with proof. Use when user asks for breakthrough, 10x, frontier, bigger dream work, or unreasonably ambitious results.
---

# Dream big

This skill turns a vague ask into one path with proof. A bold claim without proof does not count. It starts from raw evidence and ends with proof or true ceiling.

The key words "MUST", "MUST NOT", and "CAN" in this document state absolute requirements, absolute prohibitions, and true optionals.

## Input

If the call carries a task, run Steps on it. If the call is bare, send isolated subagents to scan the project for gaps. Give each subagent one surface: code, tests, history, or live behavior. Collect up to 5 gaps ranked by user harm. Ask the user to pick one. Then run Steps on the pick.

## Steps

- **End-state.** Define the end-state as a falsifiable target. State the goal beyond the goal. Work back from it. Break each assumption to first principles.
- **Ground.** State the decision this work serves. Check base rates. Inspect code, logs, and history first. State the theoretical ceiling for the target metric. Start from raw sources and SOTA baselines. Search the web for current SOTA. Cite URL, date, and number for each claim. Reproduce the local baseline by run. Name each source and where it lives. If you lack data, say so. Do not invent sources or tools.
- **Escalate.** State the tame result first. Pick one lever: 10x leap, halve bulk, sweep each case, or prove each invariant. Ban vague words like world-class. A claim without a number or a universal fails this step. Build the end-state directly. Do not water it down to a v1. Do not add scope.
- **Invariant.** Lock the hard invariant. Keep current behavior, budget, and latency ceiling intact. Kill any path that breaks the invariant.
- **Attack.** Run isolated subagents with no shared context. Give each subagent one path at a different angle, including one lateral move. Cite the kill evidence, not a gesture.
- **Decide.** Map the Pareto frontier. Drop dominated paths in public. Name the revival condition for each. Recommend exactly one path with trade-offs and build steps. Show baseline by run, delta by run, pass line, and fail line. Then make one sequential pass to merge survivors. If you merge paths, prove the merge by run against each parent. If the frontier is out of reach, prove the true ceiling with a blocking test.
