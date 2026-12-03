/**
 * 用本仓便携 Node 22 启动 run-once（系统 PATH 可能仍是 Node 18）。
 * 用法: node executor/run-with-node22.mjs once|dry-run
 */
import { spawnSync } from "node:child_process";
import path from "node:path";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const portable = path.join(ROOT, ".tools", "node-v22.23.5-win-x64", "node.exe");
const script = path.join(ROOT, "executor", "run-once.mjs");
const mode = process.argv[2] || "once";
const args = mode === "dry-run" ? [script, "--dry-run"] : [script];

const nodeBin = existsSync(portable) ? portable : "node";
if (nodeBin === "node") {
  console.warn("[loop] 未找到便携 Node 22，回退 PATH 中的 node；@cursor/sdk 需要 >=22.13");
}

const r = spawnSync(nodeBin, args, {
  cwd: ROOT,
  stdio: "inherit",
  env: process.env,
  shell: false,
});
process.exit(r.status ?? 1);
