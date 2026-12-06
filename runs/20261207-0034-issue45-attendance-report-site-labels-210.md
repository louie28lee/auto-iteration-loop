# 运行 · 2026-12-07 00:34 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第四十片：考勤标题 `attendance_report_region_prefix` / `attendance_factory_site_label` 与 `report-defaults` 只读 API（PR [#92](https://github.com/louie28lee/REPBOM/pull/92)） |
| 意义 | 第三十九片已核对 `company_name` 与两位/四位年份；标题里仍写死「浙江」「乐清工厂」，210 无法只读核对地理与厂区标签是否与配置一致 |
| PR | https://github.com/louie28lee/REPBOM/pull/92（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | v1.12.71 · `source_sha=f813346f1669003815d9ba5f4d48cf488dca8231` · `artifact_id=30be9a9809b8f8f1314a445ab6703d04` · `delivery_ready=true`；`smoke_attendance_report_title_boundary`（含 report-defaults）+ MCP/埃安/ZPP39A exit 0；回执 `deployment/receipts/210-accept-210-5173-30be9a9809b8f8f1314a445ab6703d04.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由（`instances/cnld/CASES.md`）；本轮为 #45 业务边界轮，非交付工具 |

## 预测 vs 实际

- **预测**：v1.12.71 打包 → `deploy1` → 考勤标题冒烟（defaults + 排班/确认 template）+ 埃安 + MCP + ZPP39A → `accept210 --accept-pr 92` → merge；最可能卡前端构建耗时；存量 `internal-deploy-210.js`。
- **实际**：一次通过。**偏差**：无。

## 循环步回放

1. **选题**：#45 连续业务轮；第三十九片已合，接盘点「考勤标题地理/厂区字面量」；#28 复述外部路由卡点。
2. **看现状**：`factory_attendance_report_title` 硬编码 `浙江` 与 `乐清工厂`；`instance-boundary` 无对应字段。
3. **定判据**：210 `instance-boundary` 与排班/确认 `report-defaults` 一致，且 `report-title-template` 标题由三者拼接 + 回归冒烟 + accept210 PR 92 + merge。
4. **做**：分支 `feat/issue45-attendance-report-site-labels-20261207` · commit `f813346f`。
5. **验证**：`repbom-1.12.71-20261207-003157-f813346f.tgz` → deploy1 → 四轮冒烟 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.71-20261207-003157-f813346f.tgz
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_attendance_report_title_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_mcp_probe_path_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_aion_forecast_extra_column_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 92 --zpp39a-merge-smoke
gh pr merge 92 --merge
```