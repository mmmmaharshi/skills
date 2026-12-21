# skills

[![skills.sh](https://skills.sh/b/mmmmaharshi/skills)](https://skills.sh/mmmmaharshi/skills)

Agent skills: coding standards, ambitious end states, performance audits, flexible core refactors, dependency upgrades, and project setup.

## Skills

- [bump-deps](skills/bump-deps/SKILL.md): upgrade dependencies and toolchain pins in any ecosystem.
- [coding-standards](skills/coding-standards/SKILL.md): coding principles that organize the codebase and deslope it.
- [dream-big](skills/dream-big/SKILL.md): push the current project to an ambitious end state.
- [flexible-core](skills/flexible-core/SKILL.md): refactor a core engine around the variation points of its existing features. Run it with `/flexible-core`.
- [pareto-perf-audit](skills/pareto-perf-audit/SKILL.md): find load-bearing code and make it faster.
- [setup-maharshi-workflow](skills/setup-maharshi-workflow/SKILL.md): my own project setup workflow.

## Install

```sh
npx skills@latest add mmmmaharshi/skills --skill bump-deps coding-standards dream-big flexible-core pareto-perf-audit --agent universal -y
```

Pass `--skill <name>` to install one skill. Skills install into the project at `.agents/skills/`. Add `setup-maharshi-workflow` for my full project setup.
