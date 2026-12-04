# AGENTS.md

Rules live in `skills/coding-standards/SKILL.md`. Load a skill only when its trigger matches; default to minimal context.

For code search with syntax or structure, use ast-grep (`sgconfig.yml`). Use text search only when the user asks for it.

Before adding a rule, prove no existing rule covers it and show the behavior it changes. Keep one shape per behavior.

Run `bun scripts/checks.mjs` before you call a change done. Fix every FAIL.

Commit one logical change per commit with a Conventional Commits subject. Stage only that change.

After any change to `skills/coding-standards/SKILL.md`, mirror it to `C:\Users\manoh\.agents\skills\coding-standards\SKILL.md` and diff both.

Rank gaps by user harm, then distance from the standard, then size. Fix the top one.
