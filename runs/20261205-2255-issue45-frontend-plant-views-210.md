# 运行 · 2026-12-05 22:55 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第十七片：物料查询/替代快查/项目进度/批量规则查询工厂读实例配置（PR [#69](https://github.com/louie28lee/REPBOM/pull/69)） |
| 意义 | 第十六片已覆盖查询内核与白名单等；替代详情、快查、项目进度仍写死 1000/2000，换实例会误导入口选择与 localStorage 工厂缓存 |
| PR | https://github.com/louie28lee/REPBOM/pull/69（已 MERGED → `main`） |
| 210.5173 | **pass** |
| 证据 | v1.12.47 · `3a1e4375ac2e5f3ab591c4754d47b6a292af4ef8` · `artifact_id=d8c1ea74963310f59f5c5a1ed7c79dd5`；`smoke_instance_boundary` werks=1000 plants 含 1000/2000；ZPP39A rules 1.0.1 ids_echoed；回执 `deployment/receipts/210-accept-210-5173-d8c1ea74963310f59f5c5a1ed7c79dd5.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由证据（`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`）；#45 下一批：其余 Vue 工厂散点、MCP 表名探针 |

## 预测 vs 实际

- **预测**：四页改 `plant_codes` → 打包 v1.12.47 → `deploy1` → `smoke_instance_boundary` + ZPP39A → `accept210 --accept-pr 69` → merge；最可能卡在前端 `vite build` 耗时或 210 npm 安装；存量 `internal-deploy-210.js`。
- **实际**：与预测一致。**偏差**：无。

## 循环步回放

1. **选题**：#45 OPEN 业务结构片（连续业务轮，非交付工具）；#28 复述外部路由卡点，不造 SAP 案例。
2. **看现状**：`CNLD_INSTANCE_BOUNDARY_AUDIT.md` 第十六片后前端仍有多页硬编码；PR #68 已合、210 在 v1.12.46。
3. **定判据**：210 `smoke_instance_boundary` + ZPP39A + accept210 PR 69 + merge。
4. **做**：分支 `feat/issue45-frontend-plant-views-20261205` · v1.12.47 · `3a1e4375`。
5. **验证**：`repbom-1.12.47-20261205-225354-3a1e4375.tgz` → deploy1 → smoke exit 0 → accept210 → `gh pr merge 69 --merge`。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_instance_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.47-20261205-225354-3a1e4375.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 69 --zpp39a-merge-smoke
gh pr merge 69 --merge --delete-branch
```