---
name: setup-maharshi-workflow
description: "Set up a new project from scratch: install skills, run domain modeling, set up ast-grep and Twig."
metadata:
  disable-model-invocation: "true"
---

# Setup

Run from the project root. The project needs a Git repository. If there is none, ask before you run `git init`. Install into the project only: never pass `-g`, and each skill must land in `.agents/skills/`.

Read `CLAUDE.md` and `AGENTS.md` first. Keep existing lines. If neither exists, ask which to create. Show the lines, then write after the user agrees.

## 1. Install the Matt Pocock skills

Do this step for every project.

1. `npx skills@latest add mattpocock/skills --skill '*' --agent universal -y`
2. Run `/setup-matt-pocock-skills`.
3. Confirm the skill appears in the available skills list.

## 2. Run the domain-modeling skill

Run `@domain-modeling` and follow it before Step 3.

## 3. Install the ast-grep skill

1. Read https://ast-grep.github.io/advanced/prompting.md.
2. `npx skills@latest add ast-grep/agent-skill --skill '*' --agent universal -y`
3. Add this line to `AGENTS.md`: For any code search that needs syntax or structure, use ast-grep. Use text search only when the user asks for it.
4. Confirm the skill appears in the available skills list.

## 4. Install Twig

1. Read https://twig.leostera.dev/llms.txt.
2. Require 0.6.0 or newer: `git twig --version`, `git twig skill`, `git twig new -h`.
3. If a check fails, install with `cargo install git-twig --locked` or the Homebrew tap in the source.
4. Run `git twig skill` when you need an isolated worktree.

## 5. Install coding standards

1. `npx skills@latest add mmmmaharshi/skills --skill coding-standards --agent universal -y`
2. Confirm the skill appears in the available skills list.
3. Put this line at the top of `AGENTS.md`: Follow [coding-standards](.agents/skills/coding-standards/SKILL.md) on every code change.

## 6. Install reply skills

1. `npx skills@latest add https://github.com/ayghri/i-have-adhd --skill i-have-adhd --agent universal -y`
2. `npx skills@latest add https://github.com/aminblg/simpleenglish --skill simple-english --agent universal -y`
3. Confirm both skills appear in the available skills list.
4. Put this line at the top of `AGENTS.md`: Apply the `i-have-adhd` and `simple-english` skills to every reply.

## 7. Install cyclomatic complexity

1. `npx skills@latest add https://github.com/saurabhkumar8112/cyclomatic-complexity-skill --skill cyclomatic-complexity --agent universal -y`
2. Confirm the skill appears in the available skills list.
3. Put this line at the top of `AGENTS.md`: Use the `cyclomatic-complexity` skill on every code change.

## Verification

1. `npx skills@latest list` lists every installed skill, including cyclomatic-complexity.
2. `git twig --version` reports 0.6.0 or newer.
3. `AGENTS.md` contains the ast-grep prompt, the coding standards line, the reply skill line, and the cyclomatic-complexity line.

## Setup status

Set Done when the check passes.

| Component | Status | Verification |
| --- | --- | --- |
| Matt Pocock skills | Pending | The skill is in the available skills list. |
| Domain modeling | Pending | The domain model follows the skill. |
| ast-grep skill | Pending | The skill is in the available skills list. |
| Twig | Pending | `git twig --version` reports 0.6.0 or newer. |
| ast-grep prompt in `AGENTS.md` | Pending | The line is present. |
| Coding standards line in `AGENTS.md` | Pending | The line is present. |
| i-have-adhd and simple-english skills | Pending | Both skills are in the available skills list. |
| Reply skill line in `AGENTS.md` | Pending | The line is present. |
| cyclomatic-complexity skill | Pending | The skill is in the available skills list. |
| cyclomatic-complexity line in `AGENTS.md` | Pending | The line is present. |
