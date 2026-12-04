// checks.mjs: executable version of enforceable prose. Run: bun scripts/checks.mjs
// Enforces: skill frontmatter, mirror file, artifact hygiene, conventional commits, size budget.
import { readdirSync, readFileSync, existsSync } from "fs";
import { execSync } from "child_process";
const root = new URL("..", import.meta.url).pathname;
let fail = 0;
const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) fail++; };

// 1. Skill frontmatter: name + description present
for (const s of ["coding-standards", "dream-big", "pareto-perf-audit", "setup-maharshi-workflow"]) {
  const p = `C:/Users/manoh/OneDrive/Desktop/skills/skills/${s}/SKILL.md`;
  try {
    const t = readFileSync(p, "utf8");
    ok(/^---\r?\nname: \S+\r?\ndescription: .+/m.test(t), `frontmatter ${s}`);
  } catch { ok(false, `read ${s}`); }
}
// 2. Mirror check: skills/coding-standards must equal .agents copy (AGENTS.md rule -> test)
try {
  const a = readFileSync("C:/Users/manoh/OneDrive/Desktop/skills/skills/coding-standards/SKILL.md", "utf8");
  const b = readFileSync("C:/Users/manoh/.agents/skills/coding-standards/SKILL.md", "utf8");
  ok(a === b, "coding-standards mirror in sync");
} catch (e) { ok(false, "mirror readable (" + e.message + ")"); }
// 3. Artifact hygiene: no build outputs tracked
try {
  const ls = execSync("git ls-files", { cwd: "C:/Users/manoh/OneDrive/Desktop/skills" }).toString();
  const bad = ls.split("\n").filter(f => /\.(exe|dll|zip|tgz|weights|bin|mp4|mov)$/.test(f) || /^(dist|build|out|\.next|coverage)\//.test(f));
  ok(bad.length === 0, "artifact hygiene" + (bad.length ? " BAD:" + bad.join(",") : ""));
} catch (e) { ok(false, "git ls-files"); }
// 4. Conventional commits: check HEAD subject (new work only; history grandfathered)
try {
  const log = execSync("git log --format=%s -1", { cwd: "C:/Users/manoh/OneDrive/Desktop/skills" }).toString().trim();
  const re = /^(feat|fix|docs|chore|refactor|test|ci)(\(.+\))?!?: .+/;
  ok(re.test(log), "conventional commits HEAD (" + log + ")");
} catch (e) { ok(false, "git log"); }
// 5. Size budget: AGENTS.md must stay small (forces prose into code)
try {
  const t = readFileSync("C:/Users/manoh/OneDrive/Desktop/skills/AGENTS.md", "utf8");
  ok(new TextEncoder().encode(t).length <= 2000, "AGENTS.md <=2000B (is " + new TextEncoder().encode(t).length + ")");
} catch (e) { ok(false, "AGENTS size"); }
process.exit(fail ? 1 : 0);
