# skills

The agent skills I use every day, cleaned up so anyone can use them. They work
in Claude Code, Codex, OpenCode, and any agent that reads skills from
`.agents/skills/`. Some use GitHub CLI, worktrees, or subagents when they are
available, and fall back to plain tools when they are not.

## Skills

| Skill | Say | What it does |
|---|---|---|
| `bump-deps` | "upgrade deps" | Updates packages, package managers, runtime pins, and pinned CI actions, and keeps the repo's checks green. |
| `coding-standards` | (automatic) | Keeps every change small, tested, safe, and done. |
| `dream-big` | "dream big" | Turns a vague ask into one non-obvious breakthrough with proof. |
| `pareto-perf-audit` | "performance audit" | Finds the heavy code paths, researches SOTA, and runs a measured before/after showdown. |
| `refactor-to-plugin-platform-architecture` | `/refactor-to-plugin-platform-architecture` | Finds every feature, writes an HTML design report, waits for approval, then builds a plugin platform architecture in a new worktree. |
| `setup-maharshi-workflow` | `/setup-maharshi-workflow` | Sets up a new project with skills, domain modeling, ast-grep, Twig, and conventions. |

## Install

```sh
npx skills@latest add mmmmaharshi/skills --skill bump-deps coding-standards dream-big pareto-perf-audit refactor-to-plugin-platform-architecture --agent universal -y
```

Pass `--skill <name>` to install one skill. Add `setup-maharshi-workflow` for my
full project setup. Add `-g` for a global install.

## Requirements

- Node.js with `npx` for the `skills` CLI.
- `git` for the skills that edit code.
- Each skill's own tools: package managers for `bump-deps`, or a browser opener
  for the HTML design report.

## Make them yours

These are starting points. Edit them. Put personal settings, like your platforms
or browser opener, in your `AGENTS.md` or `CLAUDE.md`, so you can update the
skills without losing them.
