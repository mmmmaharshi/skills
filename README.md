# skills

Six agent skills I use every day. They work in Claude Code, Codex, OpenCode,
and any agent that reads `.agents/skills/`. Some use GitHub CLI, worktrees, or
subagents when available, and plain tools when not.

## Install

Run:

```sh
npx skills@latest add mmmmaharshi/skills --skill bump-deps coding-standards dream-big pareto-perf-audit refactor-to-plugin-platform-architecture --agent universal -y
```

- Pass `--skill <name>` to install one skill.
- Add `-g` for a global install.
- Add `setup-maharshi-workflow` for the full project setup.

## Skills

| Skill | Say | What it does |
|---|---|---|
| `bump-deps` | "upgrade deps" | Updates packages, package managers, runtime pins, and pinned CI actions. Runs the repo's checks. |
| `coding-standards` | (automatic) | Keeps every change small, tested, safe, and done. |
| `dream-big` | "dream big" | Turns a vague ask into one non-obvious breakthrough with proof. |
| `pareto-perf-audit` | "performance audit" | Finds heavy code paths, researches SOTA, and runs a measured before/after showdown. |
| `refactor-to-plugin-platform-architecture` | `/refactor-to-plugin-platform-architecture` | Finds every feature, writes an HTML design report, waits for approval, then builds the plugin platform in a new worktree. |
| `setup-maharshi-workflow` | `/setup-maharshi-workflow` | Sets up a new project with skills, domain modeling, ast-grep, Twig, and conventions. |

## Requirements

- Node.js with `npx` for the `skills` CLI.
- `git` for the skills that edit code.
- Package managers for `bump-deps`.
- A browser opener for the HTML design report.

## Make them yours

Edit them. Put personal settings, like your platforms or browser opener, in
`AGENTS.md` or `CLAUDE.md`. Skill updates will not overwrite them.

Next: run the `npx` command under Install.
