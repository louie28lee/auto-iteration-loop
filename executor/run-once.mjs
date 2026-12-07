/**
 * 自动迭代循环 · 最小一轮
 * 读 LOOP.md →（可选）Cursor SDK 执行 → 写回 runs/ + RUNS.md
 *
 * 环境：
 *   CURSOR_API_KEY  必填（非 --dry-run）
 *   LOOP_REPO       默认本仓根
 *   REPBOM_REPO     业务仓路径。未设置时沿用现行实例的历史默认（见 instances/cnld/README.md）
 *   LOOP_INSTANCE   默认 cnld
 *   LOOP_MODEL      默认 composer-2.5
 */
import { readFile, writeFile, mkdir, appendFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = process.env.LOOP_REPO || path.resolve(__dirname, "..");
const REPBOM = process.env.REPBOM_REPO || "E:\\VSCODE\\REPBOM";
const INSTANCE = process.env.LOOP_INSTANCE || "cnld";
const MODEL = process.env.LOOP_MODEL || "composer-2.5";
const DRY = process.argv.includes("--dry-run");
// 主理人 2026-12-07 定 N=6（主轴 v2.13 §4）；改值须主理人再定
const DREAM_EVERY = 6;

function workRoundsSinceDreaming(runsPtr) {
  const files = new Set();
  for (const line of runsPtr.split(/\r?\n/)) {
    if (!/^\|\s*20\d{2}-/.test(line)) continue;
    const cols = line.split("|").map((s) => s.trim());
    if ((cols[3] || "").startsWith("整理轮")) break;
    if (cols[2]) files.add(cols[2]);
  }
  return files.size;
}

function gmt8Stamp() {
  const d = new Date(Date.now() + 8 * 3600 * 1000);
  const p = (n) => String(n).padStart(2, "0");
  return {
    date: `${d.getUTCFullYear()}${p(d.getUTCMonth() + 1)}${p(d.getUTCDate())}`,
    time: `${p(d.getUTCHours())}${p(d.getUTCMinutes())}`,
    iso: `${d.getUTCFullYear()}-${p(d.getUTCMonth() + 1)}-${p(d.getUTCDate())} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())} +0800`,
  };
}

function gh(args, cwd = ROOT) {
  const r = spawnSync("gh", args, { cwd, encoding: "utf8", shell: true });
  return { code: r.status ?? 1, out: (r.stdout || "") + (r.stderr || "") };
}

async function readInstance(instance) {
  const dir = path.join(ROOT, "instances", instance);
  const names = ["README.md", "CASES.md", "ACCEPTANCE.md"];
  const parts = [];
  for (const name of names) {
    const file = path.join(dir, name);
    if (!existsSync(file)) continue;
    parts.push(`# instances/${instance}/${name}\n${await readFile(file, "utf8")}`);
  }
  return parts.join("\n\n");
}

function roundModeText(sinceDream) {
  if (sinceDream >= DREAM_EVERY) {
    return `距上一轮整理轮已有 ${sinceDream} 个工作轮（阈值 ${DREAM_EVERY}）。**本轮 = 整理轮**，不做下方「本轮任务」的工作轮步骤 1、4、5：
- 按 LOOP「整理轮」：重读 runs/，逐条核对 PLAYBOOK、PITFALLS，补出处或标撤销
- 维护共用 Wiki（本仓 issue #2：关键依赖与进化阶梯，带出处）
- 改动走本仓分支与 PR；run-record 的 topic 必须以「整理轮」开头，acceptance_210_5173 写 n/a`;
  }
  return `距上一轮整理轮 ${sinceDream} 个工作轮（阈值 ${DREAM_EVERY}）。本轮 = 工作轮。`;
}

async function buildPrompt(loopText, playbook, pitfalls, runsPtr, instanceText) {
  return `你是「自动迭代循环」本轮执行器（Grok Build / Cursor SDK 本地）。

# 本轮轮次
${roundModeText(workRoundsSinceDreaming(runsPtr))}

# 硬边界
- 不写生产、不写源业务系统、不改镜像库结构。现行实例的具体禁写以实例 README 为准
- 上生产不在本轮；验收终点 = 当前实例验收槽全自动通过（含版本合并）
- 不找主理人人验；技术冲突自定，不问人
- 禁止为空验收造案例
- 连续 3 轮都在修交付工具时，本轮必须回到业务案例，或写明业务案例卡在哪一条证据。只写「不造案例」不算

# LOOP.md
${loopText}

# PLAYBOOK.md
${playbook}

# PITFALLS.md
${pitfalls}

# 当前实例
${instanceText}

# RUNS.md（指针）
${runsPtr}

# 本轮任务
1. 选题：按 LOOP。先做当前实例 CASES 里仍开放的业务案例。没有才选其他已登记需求。写清「意义」。若最近连续 3 轮都是交付工具，本轮回到业务案例，或在记录里写明卡点三件事（哪一条证据、缺什么才解除、本轮做不了哪一步）。
2. 看现状：对照 PITFALLS，读目标 issue/PR，读最近 runs 的选题是否同一类。
3. 定判据：本轮唯一验收 = 实例验收槽上的业务行为通过 + PR 回执 + 一份案例记录。HTTP 200 不算。
4. 做：在业务仓（${REPBOM}）独立分支改码并开/更新 PR。基线用 fetch 之后的 origin 默认分支。
5. 验证：按实例 ACCEPTANCE 部署到验收槽并做业务冒烟。
6. 案例记录：在自动迭代循环仓写出 runs/ 详情所需全部字段（见下方模板），并写预测与实际的偏差。不要只口头总结。一轮只留这一份记录。

完成后，在你的最终回复里用如下围栏给出机读摘要（供脚本落盘）：

\`\`\`run-record
slug: <短横线 slug>
topic: <一句话选题>
meaning: <意义>
pr: <URL 或 none>
acceptance_210_5173: pass|fail|partial
evidence: <build-info / 冒烟要点>
pitfalls_added: <无 | 一行坑摘要>
notes: <回退与下一步>
\`\`\`
`;
}

function parseRunRecord(text) {
  const m = text.match(/```run-record\s*([\s\S]*?)```/);
  if (!m) return null;
  const obj = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i <= 0) continue;
    obj[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return obj;
}

async function writeCase(stamp, record, rawTail) {
  const runsDir = path.join(ROOT, "runs");
  await mkdir(runsDir, { recursive: true });
  const slug = (record?.slug || "unnamed").replace(/[^\w\-]+/g, "-").slice(0, 48);
  const file = `${stamp.date}-${stamp.time}-${slug}.md`;
  const full = path.join(runsDir, file);
  const body = `# 运行 · ${stamp.iso}

| 字段 | 值 |
|---|---|
| 选题 | ${record?.topic || "(missing)"} |
| 意义 | ${record?.meaning || "(missing)"} |
| PR | ${record?.pr || "(missing)"} |
| 210.5173 | ${record?.acceptance_210_5173 || "(missing)"} |
| 证据 | ${record?.evidence || "(missing)"} |
| 新坑 | ${record?.pitfalls_added || "无"} |
| 备注 | ${record?.notes || ""} |

## 原始尾段

\`\`\`
${(rawTail || "").slice(-8000)}
\`\`\`
`;
  await writeFile(full, body, "utf8");

  const ptrLine = `| ${stamp.iso} | \`runs/${file}\` | ${record?.topic || "?"} | ${record?.acceptance_210_5173 || "?"} | ${record?.pr || ""} |\n`;
  const runsMd = path.join(ROOT, "RUNS.md");
  let existing = await readFile(runsMd, "utf8");
  if (existing.includes("| （尚无） |")) {
    existing = existing.replace(
      /\| （尚无） \| — \| — \| — \| 首轮待手动触发 \|\n?/,
      "",
    );
  }
  if (!existing.endsWith("\n")) existing += "\n";
  // insert after header separator line
  const lines = existing.split(/\r?\n/);
  const sepIdx = lines.findIndex((l) => l.startsWith("|---"));
  if (sepIdx >= 0) {
    lines.splice(sepIdx + 1, 0, ptrLine.trimEnd());
    await writeFile(runsMd, lines.join("\n") + (lines.at(-1) === "" ? "" : "\n"), "utf8");
  } else {
    await appendFile(runsMd, ptrLine, "utf8");
  }
  return file;
}

async function main() {
  const loopText = await readFile(path.join(ROOT, "LOOP.md"), "utf8");
  const playbook = await readFile(path.join(ROOT, "PLAYBOOK.md"), "utf8");
  const pitfalls = await readFile(path.join(ROOT, "PITFALLS.md"), "utf8");
  const runsPtr = await readFile(path.join(ROOT, "RUNS.md"), "utf8");
  const instanceText = await readInstance(INSTANCE);
  const prompt = await buildPrompt(loopText, playbook, pitfalls, runsPtr, instanceText);
  const stamp = gmt8Stamp();

  console.log(`[loop] root=${ROOT}`);
  console.log(`[loop] instance=${INSTANCE}`);
  console.log(`[loop] repbom=${REPBOM}`);
  console.log(`[loop] dry=${DRY}`);
  console.log(`[loop] since_dreaming=${workRoundsSinceDreaming(runsPtr)} every=${DREAM_EVERY}`);

  if (DRY) {
    const record = {
      slug: "dry-run",
      topic: "dry-run（未调用模型）",
      meaning: "验证读 LOOP → 写回路径",
      pr: "none",
      acceptance_210_5173: "n/a",
      evidence: "dry-run",
      pitfalls_added: "无",
      notes: "仅验证落盘",
    };
    const file = await writeCase(stamp, record, "dry-run");
    console.log(`[loop] wrote runs/${file}`);
    // dry-run 写完即删回指针噪音：由真人决定是否保留；此处保留以便验路径
    process.exit(0);
  }

  const apiKey = process.env.CURSOR_API_KEY;
  if (!apiKey) {
    console.error(
      "[loop] 缺少 CURSOR_API_KEY。请主理人在 Cursor 控制台生成一次并写入用户环境变量后重跑。",
    );
    process.exit(2);
  }
  if (!existsSync(REPBOM)) {
    console.error(`[loop] REPBOM 路径不存在: ${REPBOM}`);
    process.exit(3);
  }

  const { Agent } = await import("@cursor/sdk");
  const agent = await Agent.create({
    apiKey,
    model: { id: MODEL },
    local: { cwd: REPBOM },
  });

  try {
    console.log(`[loop] agent=${agent.agentId} model=${MODEL}`);
    const run = await agent.send(prompt);
    let assistantText = "";
    for await (const event of run.stream()) {
      if (event.type === "assistant") {
        for (const block of event.message.content) {
          if (block.type === "text") {
            process.stdout.write(block.text);
            assistantText += block.text;
          }
        }
      } else if (event.type === "tool_call") {
        console.log(`\n[tool] ${event.name}: ${event.status}`);
      } else if (event.type === "status") {
        console.log(`\n[status] ${event.status}`);
      }
    }
    const result = await run.wait();
    console.log(`\n[loop] run.status=${result.status}`);

    const record = parseRunRecord(assistantText) || {
      slug: "parse-failed",
      topic: "未能解析 run-record",
      meaning: "脚本兜底落盘",
      pr: "none",
      acceptance_210_5173: result.status === "finished" ? "partial" : "fail",
      evidence: `sdk_status=${result.status}`,
      pitfalls_added: "无",
      notes: "需人工从日志补案例",
    };

    const file = await writeCase(stamp, record, assistantText);
    console.log(`[loop] wrote runs/${file}`);

    const st = spawnSync("git", ["status", "--porcelain"], {
      cwd: ROOT,
      encoding: "utf8",
      shell: true,
    });
    if (st.stdout?.trim()) {
      console.log("[loop] 本仓有变更，请审查后: git add -A && git commit && git push");
    }

    const who = gh(["api", "user", "--jq", ".login"]);
    console.log(`[loop] gh.login exit=${who.code} ${(who.out || "").trim()}`);

    process.exit(result.status === "finished" ? 0 : 1);
  } finally {
    if (typeof agent.close === "function") agent.close();
    else if (agent[Symbol.asyncDispose]) await agent[Symbol.asyncDispose]();
  }
}

main().catch((err) => {
  console.error("[loop] fatal", err);
  process.exit(1);
});
