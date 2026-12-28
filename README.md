# skills

Eight agent skills I use every day. They work in Claude Code, Codex, OpenCode,
and any agent that reads `.agents/skills/`. Some use GitHub CLI, worktrees, or
subagents when available, and plain tools when not.

## Install

Run:

```sh
npx skills@latest add mmmmaharshi/skills --skill bump-deps coding-standards dream-big manuscript-writing pareto-perf-audit plain-language refactor-to-plugin-platform-architecture --agent universal -y
```

- Pass `--skill <name>` to install one skill.
- Add `-g` for a global install.
- Add `setup-maharshi-workflow` for the full project setup.

## Skills

| Skill | Say | What it does |
|---|---|---|
| `bump-deps` | "upgrade deps" | Keeps dependencies and toolchain pins current without breaking the repo. |
| `coding-standards` | (automatic) | Keeps code changes small, tested, and done instead of bloated. |
| `dream-big` | "dream big" | Pushes a vague idea to a non-obvious breakthrough, then proves it. |
| `manuscript-writing` | "write my paper" | Turns a research result into a clear, ethical, submission-ready manuscript for any field or journal, with build details kept out of the prose. |
| `pareto-perf-audit` | "performance audit" | Finds the few heavy paths that dominate runtime and proves each speedup with measurements. |
| `plain-language` | "plain English" | Keeps replies and documents clear and accessible: answer first, short steps, chunking, common words. Auto-activates in OpenCode. |
| `refactor-to-plugin-platform-architecture` | `/refactor-to-plugin-platform-architecture` | Turns a tangle of features into a core engine plus plugins, so new features are small local changes. |
| `setup-maharshi-workflow` | `/setup-maharshi-workflow` | Starts new projects with my full workflow already wired in. |

## Plain-language plugin

`plain-language` includes an OpenCode plugin. It adds `/plain-language` and injects the reply rules into every session. Say "stop adhd mode" or "normal mode" to turn the rules off for that session. Other agents load it as a normal skill.

## Requirements

- Node.js with `npx` for the `skills` CLI.
- `git` for the skills that edit code.
- Package managers for `bump-deps`.
- A browser opener for the HTML design report.
- OpenCode for `plain-language` auto-activation.

## Make them yours

Edit them. Put personal settings, like your platforms or browser opener, in
`AGENTS.md` or `CLAUDE.md`. Skill updates will not overwrite them.

Next: run the `npx` command under Install.
