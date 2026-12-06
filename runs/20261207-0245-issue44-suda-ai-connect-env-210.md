# 运行 · 2026-12-07 02:45 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#44](https://github.com/louie28lee/REPBOM/issues/44) 第二片：速达 AI `SUDA_AI_BASE_URL` 环境变量注入与只读验收 API（PR [#94](https://github.com/louie28lee/REPBOM/pull/94)） |
| 意义 | 速达 AI/视觉/表格抽取此前静默回退 `172.17.0.29:11434`；#44 要求 Ollama 基址只从环境变量读，210 须能只读核对已配置 |
| PR | https://github.com/louie28lee/REPBOM/pull/94（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | `source_sha=67078dcac8794a7ffa62e8c40cb19e3a3f5440c4` · `artifact_id=63339e4a69fffccc1dcf4f8572b35213` · `delivery_ready=true`；`smoke_suda_ai_connect_boundary` + 海康 + ZPP39A exit 0；回执 `deployment/receipts/210-accept-210-5173-63339e4a69fffccc1dcf4f8572b35213.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由；210 `prod.env` 已含 `SUDA_AI_BASE_URL`（实例登记见 `instances/cnld/suda210-address-env.defaults`） |

## 预测 vs 实际

- **预测**：打包 deploy1 → `suda-ai-connect-defaults` 显示 `configured=true` → 海康/ZPP39A 回归 → accept210 PR 94 → merge；最可能卡 210 未显式配置 `SUDA_AI_BASE_URL`；存量 `internal-deploy-210.js`。
- **实际**：首次 deploy 后冒烟即过（槽上已有 `SUDA_AI_BASE_URL`），WARN 提示值与历史字面量相同但来自 env。**偏差**：预测卡点未发生；冒烟 WARN 为有意提醒「值须来自 env 非代码默认」。

## 循环步回放

1. **选题**：#44 接海康首片（PR 93 已合）后的速达 AI Ollama 基址一片（runtime 连接路径，非交付工具）。
2. **看现状**：`suda_ai.py` 等 14 处硬编码默认 IP；#28 复述外部路由卡点。
3. **定判据**：210 `suda-ai-connect-defaults` + 回归 ZPP39A/海康 + accept210 PR 94 + merge。
4. **做**：分支 `feat/issue44-suda-ai-connect-env-20261207` · `67078dca`。
5. **验证**：`repbom-1.12.72-20261207-024022-67078dca.tgz` → deploy1 → 冒烟 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.72-20261207-024022-67078dca.tgz
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_suda_ai_connect_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_hikvision_connect_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 94 --zpp39a-merge-smoke
gh pr merge 94 --merge
```