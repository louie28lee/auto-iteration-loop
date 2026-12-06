# 运行 · 2026-12-06 23:30 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第三十九片：考勤确认 `report-title-template` 与 Excel 导出标题同源（PR [#91](https://github.com/louie28lee/REPBOM/pull/91)） |
| 意义 | 第二十九片只暴露排班标题 API；确认导出虽已用 `factory_attendance_report_title`，210 无法只读核对两位年份标题与 `company_name` 一致 |
| PR | https://github.com/louie28lee/REPBOM/pull/91（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | v1.12.70 · `source_sha=fbb2a3924cf1376dabc64af452d76af61ef152c7` · `artifact_id=993154bee649c8c929c22d6645d8f964` · `delivery_ready=true`；`smoke_attendance_report_title_boundary`（排班+确认）+ MCP/埃安/ZPP39A exit 0；回执 `deployment/receipts/210-accept-210-5173-993154bee649c8c929c22d6645d8f964.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由（`instances/cnld/CASES.md`）；本轮为 #45 业务边界轮，非交付工具 |

## 预测 vs 实际

- **预测**：v1.12.70 打包 → `deploy1` → 考勤标题冒烟（含确认路径）+ 埃安 + MCP + ZPP39A → `accept210 --accept-pr 91` → merge；最可能卡前端构建耗时或 apitest 登录；存量 `internal-deploy-210.js`。
- **实际**：一次通过。**偏差**：无。

## 循环步回放

1. **选题**：#45 连续业务轮；第三十八片已合，接盘点「考勤确认标题只读核对缺口」；#28 复述外部路由卡点。
2. **看现状**：`attendance_confirmation_service` 已读 `factory_attendance_report_title(short_year=True)`，但无只读 API；排班已有 `/report-title-template`。
3. **定判据**：210 排班与确认 `report-title-template` 标题含实例 `company_name` 且年份格式分别四位/两位 + 回归冒烟 + accept210 PR 91 + merge。
4. **做**：分支 `feat/issue45-attendance-confirmation-title-20261206` · commit `fbb2a392`。
5. **验证**：`repbom-1.12.70-20261206-232854-fbb2a392.tgz` → deploy1 → 四轮冒烟 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.70-20261206-232854-fbb2a392.tgz
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_attendance_report_title_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_mcp_probe_path_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_aion_forecast_extra_column_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 91 --zpp39a-merge-smoke
gh pr merge 91 --merge
```