# 运行 · 2026-12-06 01:03 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第十九片：MD04/自然切换工厂下拉与工艺验证/物料向导读 `plant_codes`（PR [#71](https://github.com/louie28lee/REPBOM/pull/71)） |
| 意义 | 第十八片只改默认 werks，多处 `el-option` 仍写死 1000/2000；换实例时下拉与 `/api/build-info/instance-boundary` 不一致，误导查询入口 |
| PR | https://github.com/louie28lee/REPBOM/pull/71（已 MERGED → `main` `c7593934`） |
| 210.5173 | **pass** |
| 证据 | v1.12.49 · `54ee617c70eee9f82a2de9e2aa30e11a7dc1a071` · `artifact_id=ca0e0dd0075c50de4317f4ecba8a4448`；`delivery_ready`；ZPP39A rules 1.0.1 ids_echoed；`smoke_instance_boundary` werks=1000 plants 完整；回执 `deployment/receipts/210-accept-210-5173-ca0e0dd0075c50de4317f4ecba8a4448.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由（`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`）；#45 下一批：脚本/repall6d3 工厂散点、MCP 表名字面量、公司名「力达」产品文案 |

## 预测 vs 实际

- **预测**：五处 Vue + `otherPlantCode` 辅助 → v1.12.49 打包 → `deploy1` → 双冒烟 → `accept210 --accept-pr 71` → merge；最可能卡在 `vite build` 耗时或 210 SSH；存量 `internal-deploy-210.js` + `smoke_instance_boundary` + ZPP39A。
- **实际**：与预测一致。**偏差**：无。

## 循环步回放

1. **选题**：#45 开放结构片（连续业务轮，非交付工具连修）；#28 复述外部路由证据卡点。
2. **看现状**：`RUNS.md` 第十八片已合；`SudaMd04`/`BatchNaturalSwitch` 模板仍硬编码下拉；`ProcessVerification`/`MaterialWizard` 未接 `plant_codes`。
3. **定判据**：210 双冒烟 + accept210 PR 71 + merge。
4. **做**：分支 `feat/issue45-frontend-plant-dropdowns-20261206` · v1.12.49 · `54ee617c`。
5. **验证**：`repbom-1.12.49-20261206-010235-54ee617c.tgz` → deploy1 → smoke exit 0 → accept210 → `gh pr merge 71 --merge`。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_instance_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.49-20261206-010235-54ee617c.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 71 --zpp39a-merge-smoke
gh pr merge 71 --merge --delete-branch
```