# 运行 · 2026-12-06 10:42 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第二十八片：工艺编制看板 BOM 导出表名读 `company_name`；`kanban-bom/defaults` 只读 API 与冒烟（PR [#80](https://github.com/louie28lee/REPBOM/pull/80)） |
| 意义 | 盘点仍列 `process_prepare_service` 工作表写死「力达」；验收须在真实工艺编制 API 证明 `sheet_name` 与实例边界 `company_name` 一致（与 Excel 导出同源） |
| PR | https://github.com/louie28lee/REPBOM/pull/80（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | v1.12.58 · `fa88717287f280b6b88964e82950aae1d5109e8a` · `artifact_id=cb5103ed852a9c390460b25c890471f4`；`delivery_ready`；`smoke_process_prepare_kanban_boundary` sheet=Tab03-看板BOM力达；ZPP39A rules 1.0.1 ids_echoed；回执 `deployment/receipts/210-accept-210-5173-cb5103ed852a9c390460b25c890471f4.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由（`docs/receipts` 可核对路由证据未补齐）；#45 下一批：历史 SQL/运维脚本 1000/2000、`mcp-control-plane` 余下字面量、#43 凭据 |

## 预测 vs 实际

- **预测**：v1.12.58 打包（前后端版本同步）→ `deploy1` → 三冒烟（boundary + kanban defaults + ZPP39A）→ `accept210 --accept-pr 80` → merge；最可能卡在 apitest 无工艺编制路由权限或 vite 升版遗漏；存量 `internal-deploy-210.js`。
- **实际**：与预测一致。**偏差**：无。

## 循环步回放

1. **选题**：#45 连续业务轮；#28 复述外部路由卡点，不造 SAP 案例。
2. **看现状**：`export_kanban_bom_xlsx` 仍 `Tab03-看板BOM力达`；上一片 PR #79 已合 main。
3. **定判据**：210 三冒烟 + accept210 PR 80 + merge；运行身份 SHA `fa887172`（包 manifest）。
4. **做**：分支 `feat/issue45-process-prepare-kanban-company-20261206`。
5. **验证**：`repbom-1.12.58-20261206-103939-fa887172.tgz` → deploy1 → 三脚本 exit 0 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_instance_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_process_prepare_kanban_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.58-20261206-103939-fa887172.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 80 --zpp39a-merge-smoke
gh pr merge 80 --merge
```