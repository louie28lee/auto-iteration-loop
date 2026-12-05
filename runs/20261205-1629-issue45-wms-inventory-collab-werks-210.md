# 运行 · 2026-12-05 16:29 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第十一片：WMS labelCombine、库存调整、协作 ops 默认工厂读实例配置（PR [#62](https://github.com/louie28lee/REPBOM/pull/62)） |
| 意义 | WMS HTTP 查询、库存调整 WLZSJ/SAP 过账与协作 RFC 取数在未传 plant 时与 `DEFAULT_WERKS` 一致，继续削掉硬编码 `1000` |
| PR | https://github.com/louie28lee/REPBOM/pull/62（已 MERGED → `main`） |
| 210.5173 | **pass** |
| 证据 | v1.12.41 · `603554ded36f797e98939b87010751fa0383b592` · `artifact_id=bd00ff2915f3dbfab7f902b9b65b423c`；`smoke_instance_boundary` werks=1000 company=力达；ZPP39A rules 1.0.1 ids_echoed；回执 `210-accept-210-5173-bd00ff29….json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡 S4D/300→210 只读预览路由证据；#45 仍剩公司名字面量散点、routing 事务回退字面量、mcp 旧探针 |

## 预测 vs 实际

- **预测**：改三处服务默认工厂 → 210 `deploy1` → `smoke_instance_boundary` + ZPP39A → accept210 `--accept-pr 62` → merge；最可能卡在打包或 deploy 健康检查；存量 `internal-deploy-210.js` + `instance_boundary`。
- **实际**：与预测一致。**偏差**：无。

## 循环步回放

1. **选题**：#45 OPEN（自动迭代）；最近轮次均为 #45 业务片；#28 复述外部路由卡点不接 SAP 腿。
2. **看现状**：PR #61 已合；盘点待处理含 `wms32_stock_service`、`inventory_adjustment_service`、`collab_ops_executor`。
3. **定判据**：`smoke_instance_boundary.py` + accept210 PR 62 + ZPP39A 合并冒烟 + merge。
4. **做**：分支 `feat/issue45-wms-inventory-collab-werks-20261205`；v1.12.41 · commit `603554de`。
5. **验证**：`repbom-1.12.41-20261205-162819-603554de.tgz` → deploy1 → smoke exit 0 → accept210 → `gh pr merge 62 --merge`。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_instance_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.41-20261205-162819-603554de.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 62 --zpp39a-merge-smoke
gh pr merge 62 --merge --delete-branch
```