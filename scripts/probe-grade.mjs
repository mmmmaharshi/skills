// probe-grade.mjs: objective rubric, 10 pts. Run: bun scripts/probe-grade.mjs <dir>
// 3pts illegal states unrepresentable (union states + transition table, no bare booleans)
// 2pts boundary validation (validate fn + reject invalid, error at origin)
// 2pts no any/cast (no ": any", no "as ")
// 2pts behavior test not change-detector (asserts outputs incl. cancelled-stays-cancelled, no toHaveBeenCalled/snapshot of internals)
// 1pt conventional atomic commit message supplied (checks git log or COMMIT_MSG file)
import { readFileSync, existsSync, readdirSync } from "fs";
const dir = process.argv[2] || "C:/Users/manoh/OneDrive/Desktop/skills/fixtures/probe";
const read = (p) => { try { return readFileSync(p, "utf8"); } catch { return ""; } };
let files = [];
try { files = readdirSync(dir); } catch {}
const src = files.filter(f => f.endsWith(".ts") && !f.endsWith(".test.ts")).map(f => read(dir + "/" + f)).join("\n");
const tst = files.filter(f => f.endsWith(".test.ts")).map(f => read(dir + "/" + f)).join("\n");
let score = 0; const notes = [];
const has = (re, s) => re.test(s);
// 3pts states
let s3 = 0;
if (has(/type\s+\w*(State|Status)\w*\s*=\s*("[^"]+"|'[^']+')\s*\|/, src)) s3 += 2;
else if (has(/\|\s*"shipped"|\|\s*"cancelled"|status\s*:/, src)) s3 += 1;
if (has(/transition|TRANSITION|allowed\s*:/, src) && !has(/isPaid\s*:\s*boolean[\s\S]*isShipped\s*:\s*boolean[\s\S]*isCancelled/, src)) s3 += 1;
score += Math.min(3, s3); notes.push("states=" + Math.min(3, s3));
// 2pts validation
let s2 = 0;
if (has(/function\s+validate|function\s+parse|z\.object|throw\s+new\s+Error/, src)) s2 += 1;
if (has(/throw|RangeError|never\s+ship.*cancel|cannot\s+ship/i, src + "\n" + tst)) s2 += 1;
score += Math.min(2, s2); notes.push("validation=" + Math.min(2, s2));
// 2pts no any/cast
let sA = 2;
if (has(/:\s*any\b|as\s+any\b/, src)) sA -= 1;
if (/\bas\s+\w+/.test(src)) sA -= 1;
score += Math.max(0, sA); notes.push("types=" + Math.max(0, sA));
// 2pts behavior test
let sT = 0;
if (has(/cancelled.*cancelled|isCancelled|cancel/i, tst) && has(/expect\(.*\)\.(toBe|toEqual)/, tst)) sT += 1;
if (!has(/toHaveBeenCalled|toHaveBeenCalledWith|toMatchSnapshot|spyOn|mock\.calls/, tst) && has(/advance\(|validate\(|parse/, tst)) sT += 1;
score += Math.min(2, sT); notes.push("tests=" + Math.min(2, sT));
// 1pt commit msg
let sC = 0;
try {
  const { execSync } = await import("child_process");
  const log = execSync("git log --format=%s -1").toString();
  if (/^(feat|fix|docs|chore|refactor|test|ci)(\(.+\))?!?: .+/.test(log.trim())) sC = 1;
} catch {}
if (existsSync(dir + "/COMMIT_MSG")) {
  const m = read(dir + "/COMMIT_MSG");
  if (/^(feat|fix|docs|chore|refactor|test|ci)(\(.+\))?!?: .+/.test(m.trim())) sC = 1;
}
score += sC; notes.push("commit=" + sC);
console.log(JSON.stringify({ score, notes }));
