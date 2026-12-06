# 运行 · 2026-12-06 21:28 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第三十七片：MCP 探针缺省路径与 `SAP_CORE_ENV`/`SAP_CORE_ROOT`；`GET /api/build-info/mcp-probe-defaults`（PR [#89](https://github.com/louie28lee/REPBOM/pull/89)） |
| 意义 | 第三十六片后盘点仍剩 `scripts/mcp-control-plane/tasks` 的 `E:\VSCODE\REPBOM` 与 SAP-CORE `.env` 字面量；须在 210 只读核对与仓库根同源，避免 Mac/IT01 路径分叉 |
| PR | https://github.com/louie28lee/REPBOM/pull/89（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | v1.12.68 · `source_sha=61dd1d25a0ed2a54c41b071198e64a5e6f601960` · `artifact_id=e1e58d452a3d9788dec2bb6df0444a57` · `delivery_ready`；`smoke_mcp_probe_path_boundary` + 埃安 + ZPP39A exit 0；回执 `deployment/receipts/210-accept-210-5173-e1e58d452a3d9788dec2bb6df0444a57.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由（`instances/cnld/CASES.md`）；`nodes.json` / outbox 归档仍未改（盘点「历史归档」例外） |

## 预测 vs 实际

- **预测**：v1.12.68 打包 → `deploy1` → 新 MCP 路径冒烟 + 埃安 + ZPP39A → `accept210 --accept-pr 89` → merge；最可能卡 prod 槽备份权限或 apitest 登录；存量 `internal-deploy-210.js`。
- **实际**：一次通过。**偏差**：无。

## 循环步回放

1. **选题**：#45 连续业务轮（issue 已 CLOSED，盘点未完）；不接交付工具-only；#28 复述外部路由卡点。
2. **看现状**：PR #88 已合并；`probe-matnr-rules-v2` 仍硬编码 JSON 落盘路径；多支探针硬编码 `E:\VSCODE\SAP\SAP-CORE\.env`。
3. **定判据**：210 `mcp-probe-defaults` 无 legacy `E:\VSCODE` 路径 + 埃安/ZPP39A 回归 + accept210 PR 89 + merge。
4. **做**：分支 `feat/issue45-mcp-probe-path-defaults-20261206` · commit `61dd1d25`。
5. **验证**：`repbom-1.12.68-20261206-212251-61dd1d25.tgz` → deploy1 → 三轮冒烟 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.68-20261206-212251-61dd1d25.tgz
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_mcp_probe_path_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_aion_forecast_extra_column_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 89 --zpp39a-merge-smoke
gh pr merge 89 --merge
```