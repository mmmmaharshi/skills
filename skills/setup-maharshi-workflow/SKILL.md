---
name: setup-maharshi-workflow
description: "Set up a new project from scratch: install skills, run domain modeling, set up ast-grep and Twig."
metadata:
  disable-model-invocation: "true"
---

# Setup

Run these steps from the project root. The project must have a Git repository. Install every skill into the project only. Do not pass `-g`. Each install must land in `.agents/skills/`. If the project has no Git repository, ask the user. Run `git init` only after the user agrees.

Read `CLAUDE.md` and `AGENTS.md` at the repo root before you write. If a required line is already there, leave it. If neither file exists, ask the user which to create. Show the lines you will add, then write only after the user agrees.

## 1. Install the Matt Pocock skills

This step is required for every project.

1. `npx skills@latest add mattpocock/skills --skill '*' --agent universal -y`
2. Run `/setup-matt-pocock-skills` in the agent session.
3. Confirm the skill appears in the available skills list.

## 2. Run the domain-modeling skill

Run the `@domain-modeling` skill from the Matt Pocock skills and follow it before continuing.

## 3. Install the ast-grep skill

1. Read https://ast-grep.github.io/advanced/prompting.md
2. `npx skills@latest add ast-grep/agent-skill --skill '*' --agent universal -y`
3. Add this line to `AGENTS.md`: For any code search that needs syntax or structure, use ast-grep. Use text search only when the user asks for it.
4. Confirm the skill appears in the available skills list.

## 4. Install Twig

1. Read https://twig.leostera.dev/llms.txt.
2. Check `git twig --version`, `git twig skill`, and `git twig new -h`. Version 0.6.0 or newer is required.
3. If the check fails, install with `cargo install git-twig --locked` or the Homebrew tap in the source.
4. Run `git twig skill` and follow the bundled instructions when you need an isolated worktree.

## 5. Install coding standards

1. `npx skills@latest add mmmmaharshi/skills --skill coding-standards --agent universal -y`
2. Confirm the skill appears in the available skills list.
3. Put this line at the top of `AGENTS.md`: Follow [coding-standards](.agents/skills/coding-standards/SKILL.md) on every code change.

## Verification

- `npx skills@latest list` lists all installed skills from the project.
- `git twig --version` reports 0.6.0 or newer.
- `AGENTS.md` contains the ast-grep prompt and the coding standards line.

## Setup status

Change Pending to Done after each check passes.

| Component | Status | Verification |
| --- | --- | --- |
| Matt Pocock skills | Pending | Skill appears in the available skills list. |
| Domain modeling | Pending | The domain model is recorded per the skill. |
| ast-grep skill | Pending | Skill appears in the available skills list. |
| Twig | Pending | `git twig --version` reports 0.6.0 or newer. |
| ast-grep prompt in `AGENTS.md` | Pending | The line is present. |
| Coding standards line in `AGENTS.md` | Pending | The line is present. |
