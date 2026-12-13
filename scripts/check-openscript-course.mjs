#!/usr/bin/env node
// Compiles and runs every OpenScript example of the /learn/openscript course.
// For each content/openscript/examples/**/*.oscript it runs the openscript skill's
// validate.mjs (compile, as the /trading editor does), then runs it on bars:
//  - chapters 1-34: the skill's run.mjs on the index bars (--bars);
//  - chapters 35+: scripts/openscript-course-run.mjs, which backtests strategies
//    with backtest(), serves req.symbol reads from the local bar files, and runs
//    volume and open-interest studies on stock bars (--volume-bars).
// Fails on any compiler error, runtime stop, OS2020, a plot absent on every bar,
// a strategy with no trades, or any warning code.
// Usage: node scripts/check-openscript-course.mjs --skill <dir> --bars <index bars.json> --volume-bars <stock bars.json>
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const arg = (k, d) => { const i = process.argv.indexOf(k); return i === -1 ? d : process.argv[i + 1]; };
const SKILL = arg("--skill", process.env.OPENSCRIPT_SKILL || "");
const BARS = arg("--bars", process.env.OPENSCRIPT_BARS || "");
const VBARS = arg("--volume-bars", process.env.OPENSCRIPT_VOLUME_BARS || "");
const EX = path.join(ROOT, "content", "openscript", "examples");
if (!SKILL || !BARS || !VBARS) { console.error("usage: --skill <dir> --bars <index bars.json> --volume-bars <stock bars.json>"); process.exit(2); }

const files = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else if (f.endsWith(".oscript")) files.push(f); } })(EX);
files.sort();
let fail = 0;
const report = [];
for (const f of files) {
  const rel = path.relative(EX, f);
  const v = spawnSync("node", [path.join(SKILL, "validate.mjs"), f], { encoding: "utf8" });
  const vOut = (v.stdout || "") + (v.stderr || "");
  const chapter = Number((rel.match(/^ch(\d+)/) || [])[1] || 0);
  const r = chapter >= 35
    ? spawnSync("node", [path.join(ROOT, "scripts", "openscript-course-run.mjs"), f, "--bars", BARS, "--volume-bars", VBARS], { encoding: "utf8" })
    : spawnSync("node", [path.join(SKILL, "run.mjs"), f, BARS, "--symbol", "NIFTY", "--exchange", "NSE_INDEX", "--interval", "D"], { encoding: "utf8" });
  const rOut = (r.stdout || "") + (r.stderr || "");
  const problems = [];
  if (v.status !== 0 || !/PASSED/.test(vOut)) problems.push("validate failed");
  if (/OS2020/.test(vOut + rOut)) problems.push("OS2020");
  const warns = [...vOut.matchAll(/\b(OS8\d{3})\b/g)].map((m) => m[1]);
  if (warns.length) problems.push("warnings " + [...new Set(warns)].join(","));
  if (r.status !== 0) problems.push("run failed");
  if (/absent on every bar/.test(rOut)) problems.push("plot absent on every bar");
  if (problems.length) { fail++; console.log("FAIL " + rel + ": " + problems.join("; ") + "\n" + vOut.split("\n").filter((l) => /OS\d{4}|error|line/i.test(l)).slice(0, 8).join("\n") + "\n" + rOut.split("\n").slice(0, 6).join("\n")); }
  report.push({ file: rel, ok: problems.length === 0, run: rOut.trim().split("\n").slice(0, 12) });
}
fs.writeFileSync(path.join(ROOT, "content", "openscript", "check-report.json"), JSON.stringify({ total: files.length, failed: fail, results: report }, null, 2));
console.log((fail ? "FAILED " : "ALL PASSED ") + (files.length - fail) + "/" + files.length + " examples compile and run clean");
process.exit(fail ? 1 : 0);
