# 运行 · 2026-12-06 11:44 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第二十九片：考勤排班/确认 Excel 标题读 `company_name`；`report-title-template` 只读 API 与冒烟（PR [#81](https://github.com/louie28lee/REPBOM/pull/81)） |
| 意义 | 盘点仍列公司名「力达」散点在考勤导出标题；验收须在真实 `/api/attendance-scheduling/report-title-template` 证明与 `instance-boundary.company_name` 拼出的厂区标题一致（与 Excel export 同源） |
| PR | https://github.com/louie28lee/REPBOM/pull/81（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | v1.12.59 · `afb54ec5ec01f0832c3db333765f66ee7924a319` · `artifact_id=01b03909e570d672e7bd79d6dbdbbbec`；`delivery_ready`；`smoke_attendance_report_title_boundary` title=浙江力达乐清工厂考勤表(2026年12月自招）；ZPP39A rules 1.0.1 ids_echoed；回执 `deployment/receipts/210-accept-210-5173-01b03909e570d672e7bd79d6dbdbbbec.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由（`docs/receipts` 可核对路由证据未补齐）；#45 下一批：历史 SQL/运维脚本 1000/2000、`mcp-control-plane` 余下字面量、#43 凭据 |

## 预测 vs 实际

- **预测**：v1.12.59 打包（前后端版本同步）→ `deploy1` → 三冒烟（boundary + attendance title + ZPP39A）→ `accept210 --accept-pr 81` → merge；最可能卡在 apitest 无考勤模块权限或新路由未注册；存量 `internal-deploy-210.js`。
- **实际**：与预测一致。**偏差**：无。

## 循环步回放

1. **选题**：#45 连续业务轮；#28 复述外部路由卡点，不造 SAP 案例。
2. **看现状**：排班/确认服务内联「浙江{力达}乐清工厂考勤表」；上一片 PR #80 已合 main。
3. **定判据**：210 三冒烟 + accept210 PR 81 + merge；运行身份 SHA `afb54ec5`（包 manifest）。
4. **做**：分支 `feat/issue45-attendance-report-title-company-20261206`。
5. **验证**：`repbom-1.12.59-20261206-114247-afb54ec5.tgz` → deploy1 → 三脚本 exit 0 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_instance_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_attendance_report_title_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.59-20261206-114247-afb54ec5.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 81 --zpp39a-merge-smoke
gh pr merge 81 --merge
```