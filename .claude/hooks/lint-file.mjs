// PostToolUse hook: after Claude edits or writes a .ts/.tsx file, run ESLint
// on that file and hand any problems back to Claude to fix.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

const input = JSON.parse(readFileSync(0, "utf8"));
const file = input.tool_input?.file_path;
const root = process.env.CLAUDE_PROJECT_DIR ?? input.cwd ?? process.cwd();

if (!file || !/\.tsx?$/.test(file) || !existsSync(file)) process.exit(0);
const rel = path.relative(root, file);
if (rel.startsWith("..") || path.isAbsolute(rel)) process.exit(0);

const r = spawnSync("npx", ["eslint", "--no-warn-ignored", rel], { cwd: root, encoding: "utf8" });
if (r.status === 0) process.exit(0);

const output = `${r.stdout}${r.stderr}`.trim();
console.log(JSON.stringify({ decision: "block", reason: `ESLint found problems in ${rel}:\n${output}` }));
