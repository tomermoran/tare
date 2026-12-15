// Stop hook: before Claude finishes, typecheck and run the unit tests. Skipped
// when no .ts/.tsx file has changed, so question-only turns stay fast.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

const input = JSON.parse(readFileSync(0, "utf8"));
// Already continuing because of this hook: let it stop rather than loop.
if (input.stop_hook_active) process.exit(0);

const root = process.env.CLAUDE_PROJECT_DIR ?? input.cwd ?? process.cwd();
const run = (cmd, args) => spawnSync(cmd, args, { cwd: root, encoding: "utf8" });

const status = run("git", ["status", "--porcelain"]);
const changed = status.stdout.split("\n").some((line) => /\.tsx?"?$/.test(line.trim()));
if (status.status !== 0 || !changed) process.exit(0);

const checks = [
  // Route types (PageProps, LayoutProps) live in .next/types; a fresh clone has none.
  ["Route types (npx next typegen)", ["next", "typegen"]],
  ["Typecheck (npx tsc --noEmit)", ["tsc", "--noEmit"]],
  ["Unit tests (npx vitest run --project unit)", ["vitest", "run", "--project", "unit"]],
];
for (const [name, args] of checks) {
  const r = run("npx", args);
  if (r.status !== 0) {
    const output = `${r.stdout}${r.stderr}`.trim().split("\n").slice(-60).join("\n");
    console.log(JSON.stringify({ decision: "block", reason: `${name} failed. Fix it before finishing:\n${output}` }));
    process.exit(0);
  }
}
