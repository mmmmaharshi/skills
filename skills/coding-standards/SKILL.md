---
name: coding-standards
description: Coding standards for every code change. Use when writing or editing code, and before calling a change done.
---

# Coding Standards for Code Changes to Indicate Requirement Levels

Status of this Memo

   This document specifies Best Current Practice for every code change.
   It requests discussion and suggestions for improvements. Distribution
   of this memo is unlimited.

Abstract

   In many code changes several rules are cited to signify the
   requirements in the specification. These words are often capitalized.
   This document defines these words as they apply to this codebase.
   Agents who follow these guidelines should incorporate this phrase
   near the beginning of their change:

      The key words "MUST", "MUST NOT", "REQUIRED", "SHALL", "SHALL
      NOT", "SHOULD", "SHOULD NOT", "RECOMMENDED", "MAY", and
      "OPTIONAL" in this document are to be interpreted as described in
      RFC 2119.

   Note that the force of these words is modified by the requirement
   level of the change in which they are used.

1. MUST   This word, or the terms "REQUIRED" or "SHALL", mean that the
   definition is an absolute requirement of the change.

   - YAGNI. Build only what the current requirement needs.
   - KISS. Choose the simplest implementation that fully meets the
     requirement.
   - No Backward Compatibility. Delete the retired code path in the same
     change. Keep one shape per behavior.
   - Separation of Concerns. Give each module, function, and component
     one clear responsibility.
   - Explicit over Implicit. Make behavior, dependencies, and defaults
     visible at the call site.
   - Fail Fast. Validate inputs at the boundary. Reject invalid states
     early where they originate.
   - Type Safety. Let the type system carry the contract.
   - Error Handling. Handle each error at the boundary that can act on
     it. Report success only for a verified operation.
   - Security by Default. Validate untrusted input. Enforce access
     controls.
   - Atomic Commits. Land one logical change per commit.
   - Conventional Commits. Follow the Conventional Commits specification.
   - Behavioral Testing. Test observable behavior. Pair the test with an
     oracle that can fail.
   - Deterministic Testing. Make tests repeatable.
   - Documentation Accuracy. Update documentation in the same change
     that makes it wrong.
   - Evidence-Based Engineering. Read the file, run the probe, or call
     the tool before concluding. Every number comes from a command run.
   - Invariant Enforcement. Enforce every implicit constraint through
     boundary validation, types, and tests.
   - Make Illegal States Unrepresentable. Model lifecycle as explicit
     states with a transition table. No illegal combination.
   - Entity Identity. Give every entity one ID assigned once. Refer by
     that ID.
   - Principle Precedence. Correctness, security, and explicit
     requirements outrank simplicity.
   - Completion. List every rule this diff touches and the evidence it
     is satisfied. Only checked rules count.

2. MUST NOT   This phrase, or the phrase "SHALL NOT", mean that the
   definition is an absolute prohibition of the change.

   - MUST NOT keep shims, fallbacks, or migrations unless the
     requirement names them.
   - MUST NOT use casts, assertions, or untyped values to evade the
     type contract.
   - MUST NOT assert internal calls, their order, or snapshots of
     internals. A test fails when behavior breaks, not when code moves.
   - MUST NOT depend on execution order, live services, or arbitrary
     delays in tests.
   - MUST NOT commit build outputs, archives, model weights, or
     profiling dumps. Commit only source, config, and intentional
     assets.
   - MUST NOT bypass a hook or loosen a check to make a change pass.
   - MUST NOT create real accounts or write to production to verify.
   - MUST NOT estimate from reading code. Assumptions are not facts.
   - MUST NOT patch over a known cause with a guard, retry,
     catch-and-ignore, flag, or fallback. Remove the cause in the same
     change.

3. SHOULD   This word, or the adjective "RECOMMENDED", mean that there
   may exist valid reasons in particular circumstances to ignore a
   particular item, but the full implications must be understood and
   carefully weighed before choosing a different course.

   - Question the Premise. Before non-trivial work, ask once if a
     simpler or sturdier approach exists.
   - Reference Implementation Review. When the shape is known and
     unknown here, review two references first. Name the contract and
     the edge cases, then stop.
   - Incremental Development. Land small, verified steps. Keep the
     system working at every one.
   - Rationale Comments. Comment the constraint, trade-off, or
     non-obvious decision the code cannot show.
   - Acceptance Criteria. Before non-trivial work, state how success is
     measured. Cover the cases the specification names.
   - DRY. Keep each piece of business knowledge in one place.
   - Single Source of Truth. Name one authoritative owner before
     changing a duplicated value. Point consumers at the owner.
   - Least Surprise. Follow established conventions.
   - Minimal API Surface. Expose only what callers need.
   - Stable Function Signatures. Prefer a named option over a boolean
     flag. Break a signature deliberately.
   - Command-Query Separation. A function either changes state or
     answers a question, not both.
   - Observability. Log, measure, or trace where it diagnoses a real
     operational problem.
   - Regression Testing. Fix a bug with a focused test that fails
     before the fix and guards afterward.
   - Dependency Isolation. Wrap external dependencies behind interfaces
     and adapters.
   - Verifiable Delivery. Verify through a real workflow, screenshot,
     or measurement. For user-visible paths, drive that path locally.
   - Multi-Stakeholder Design. Optimize each interface for UX, DX, and
     AX. Trade none for another.
   - Deep Modules. Keep a small interface that hides much work. Take
     complexity into the module, not onto callers.

4. SHOULD NOT   This phrase, or the phrase "NOT RECOMMENDED" mean that
   there may exist valid reasons in particular circumstances when the
   particular behavior is acceptable or even useful, but the full
   implications should be understood and the case carefully weighed
   before implementing any behavior described with this label.

   - SHOULD NOT add a package for a few lines. Prefer libraries already
     in the tree. Read their types and docs first.
   - SHOULD NOT extract a shared component before the third occurrence.
     When the same UI pattern appears thrice, list every occurrence and
     the props that vary, then extract one component with variants.
   - SHOULD NOT parallelize until profiling shows I/O is the bottleneck.
     Batch independent awaits with Promise.all, preserve error and
     ordering semantics, benchmark before and after, and reverse the
     change if latency does not drop.
   - SHOULD NOT optimize without a ceiling. Compute the theoretical
     limit first, profile real journeys, change one thing per
     experiment, take six samples and use the median, run
     control-candidate-control, and declare a plateau at three changes
     inside noise.

5. MAY   This word, or the adjective "OPTIONAL", mean that an item is
   truly optional. One implementor may choose to include the item
   because a particular context requires it while another may omit the
   same item. An implementation which does not include a particular
   option MUST be prepared to interoperate with one which does.

   - MAY use property-based or model-based tests where behavior follows
     an invariant or state machine. Show a past bug and the property
     that fails on it.
   - MAY write a TLA+ model where the state machine has concurrent
     actors or a large state space. Check safety and liveness. The
     result proves properties of the model only; the code still needs
     tests.
   - MAY keep compensation for an external, transient cause. Record its
     cause and expiry.
   - MAY run a long-lived process detached with systemd-run, nohup,
     setsid, or tmux when the user asks for survival past the session.
     Otherwise run it in the foreground of your own shell.

6. Guidance in the use of these Imperatives

   Imperatives of the type defined in this memo must be used with care
   and sparingly. In particular, they MUST only be used where actually
   required for correctness or to limit behavior which has potential
   for causing harm (e.g., data loss, secret exposure). For example,
   they must not be used to impose a particular method on implementors
   where the method is not required for the requirement.

7. Security Considerations

   These terms are frequently used to specify behavior with security
   implications. The effects on security of not implementing a MUST or
   SHOULD, or doing something the specification says MUST NOT or SHOULD
   NOT be done may be very subtle. Authors should take the time to
   elaborate the security implications of not following recommendations
   as most readers will not have had the benefit of the discussion that
   produced the change. Keep secrets and sensitive data out of logs and
   client code.

8. Slop indicators

   The following are evidence of non-conformance. Treat each as a
   defect in review: implicit coupling; layer-first folders;
   duplication; representable illegal states; god files; shotgun
   surgery; layering violations; pass-through wrappers; errors or
   validation away from the boundary; change detector tests;
   compensating code over a known cause; workarounds without a cause
   and an expiry.
