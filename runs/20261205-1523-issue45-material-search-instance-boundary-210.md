# 运行 · 2026-12-05 15:23 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第十片：物料搜索与内存缓存桶读实例 `plant_codes`（PR [#61](https://github.com/louie28lee/REPBOM/pull/61)） |
| 意义 | 物料主数据搜索、内存索引与自然切换库存快照在未传 factory 时与 `DEFAULT_WERKS` / `PLANT_CODES` 一致，避免硬编码 `1000`/`2000` 分桶 |
| PR | https://github.com/louie28lee/REPBOM/pull/61（已 MERGED → `main`） |
| 210.5173 | **pass** |
| 证据 | v1.12.40 · `1c660213d7b443ef891ed48cfb97f891f2864af7` · `artifact_id=f282b7434c1271f1ca6004213f24af07`；`smoke_instance_boundary` werks=1000 company=力达；ZPP39A rules 1.0.1；回执 `210-accept-210-5173-f282b743….json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡 S4D/300→210 只读预览路由证据；#45 仍剩公司名字面量散点、mcp 旧探针、`wms32_stock_service` 等 |

## 预测 vs 实际

- **预测**：改 `material_service`、三套内存搜索引擎、`enhanced_material_service`、`batch_natural_switch` 库存 WH；210 `deploy1` → `smoke_instance_boundary` → accept210 `--accept-pr 61` → merge；最可能卡在本地无 pytest（依赖 210 冒烟）。
- **实际**：与预测一致。**偏差**：无。

## 循环步回放

1. **选题**：#45 OPEN（自动迭代）；最近轮次均为 #45 业务片；不接 #28 SAP 腿（`instances/cnld/CASES.md`）。
2. **看现状**：PR #60 已合；盘点待处理含物料搜索引擎缓存键。
3. **定判据**：`smoke_instance_boundary.py` + accept210 PR 61 + ZPP39A 合并冒烟 + merge。
4. **做**：分支 `feat/issue45-material-search-instance-boundary-20261205`；v1.12.40 · commit `1c660213`。
5. **验证**：`repbom-1.12.40-20261205-152323-1c660213.tgz` → deploy1 → smoke exit 0 → accept210 → `gh pr merge 61 --merge`。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_instance_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.40-20261205-152323-1c660213.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 61 --zpp39a-merge-smoke
gh pr merge 61 --merge --delete-branch
```