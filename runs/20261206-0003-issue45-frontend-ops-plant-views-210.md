# 运行 · 2026-12-06 00:03 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第十八片：工单领料/WMS/MD04/协作台等运维页默认工厂读实例配置（PR [#70](https://github.com/louie28lee/REPBOM/pull/70)） |
| 意义 | 第十七片后仍有多个运维向 Vue 页写死 `1000`；换实例时查询默认值与展示工厂不符，与后端已读 `DEFAULT_WERKS` 的路径不一致 |
| PR | https://github.com/louie28lee/REPBOM/pull/70（已 MERGED → `main`） |
| 210.5173 | **pass** |
| 证据 | v1.12.48 · `f468e05f36e3abdde3a10ef028f931d8eba07532` · `artifact_id=fc7b5d59788a993fe9830682188c85be`；`delivery_ready`；ZPP39A rules 1.0.1 ids_echoed；回执 `deployment/receipts/210-accept-210-5173-fc7b5d59788a993fe9830682188c85be.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由（`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`），本轮不造 SAP 案例；#45 下一批：工艺验证/物料向导等前端散点、MCP 表名字面量 |

## 预测 vs 实际

- **预测**：七页接 `instanceBoundary` → v1.12.48 打包 → `deploy1` → `smoke_instance_boundary` + ZPP39A → `accept210 --accept-pr 70` → merge；最可能卡在 210 部署 npm/磁盘或 `vite build` 耗时；存量 `internal-deploy-210.js` + 双冒烟脚本。
- **实际**：与预测一致。**偏差**：无。

## 循环步回放

1. **选题**：#45 开放业务结构片（连续业务轮）；#28 复述外部路由证据卡点。
2. **看现状**：`CNLD_INSTANCE_BOUNDARY_AUDIT.md` 第十七片后 `WoIssueStudio`/`WmsStock`/`SudaMd04` 等仍硬编码；PR #69 已合、210 在 v1.12.47。
3. **定判据**：210 双冒烟 + accept210 PR 70 + merge。
4. **做**：分支 `feat/issue45-frontend-ops-plant-views-20261205` · v1.12.48 · `f468e05f`。
5. **验证**：`repbom-1.12.48-20261205-235851-f468e05f.tgz` → deploy1 → smoke exit 0 → accept210 → `gh pr merge 70 --merge`。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_instance_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.48-20261205-235851-f468e05f.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 70 --zpp39a-merge-smoke
gh pr merge 70 --merge --delete-branch
```