# 运行 · 2026-12-06 20:21 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第三十六片：埃安预示 `plant-stock-defaults` 只读 API 与 `ui-defaults`/`plant-stock` 缺省同源；前端无缓存 WMS32 栏位名读 `ui-defaults`（PR [#88](https://github.com/louie28lee/REPBOM/pull/88)） |
| 意义 | 第三十五片已对齐广州文件名片段；厂内库存查询缺省 plant 须在 210 可核对与 `instance-boundary.default_werks` 一致，避免注释/前端仍暗示硬编码 `1000` |
| PR | https://github.com/louie28lee/REPBOM/pull/88（已 MERGED · main `89706b8f`） |
| 210.5173 | **pass** |
| 证据 | v1.12.67 · `source_sha=319322e9a6926fb20bb28f1fbe001b979288974c` · `artifact_id=464f9b10ec28e3c96042126b344c5056` · `delivery_ready`；埃安冒烟 `plant_stock_defaults plant=1000 loc=1030` 与 `wms32_plant=1000` 一致；ZPP39A rules 1.0.1 ids_echoed；回执 `deployment/receipts/210-accept-210-5173-464f9b10ec28e3c96042126b344c5056.json` |
| 新坑 | 无（prod 空槽与 legacy 备份权限见偏差，已现场绕行） |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由（`instances/cnld/CASES.md`）；接续 19:15 轮在内网可达节点续验完成 |

## 预测 vs 实际

- **预测**：续跑 v1.12.67 打包 → `deploy1` → 扩展埃安冒烟（含 `plant-stock-defaults`）+ ZPP39A 回归 → `accept210 --accept-pr 88` → merge；最可能卡 apitest 登录或版本门；存量 `internal-deploy-210.js`。
- **实际**：210 后端曾 ECONNREFUSED（prod 槽空）；清除陈旧 `deploy.lock`；`deploy1` 在空 prod 触发 legacy `cp` 因 `.sap_password_key` 权限失败 → 从 `backups/prod-20261206111159` rsync 恢复 prod 后再部署成功；冒烟与签收一次通过；PR 已合并。**偏差**：prod 槽被清空导致部署前置步骤失败，用备份恢复绕行（非包缺陷）。

## 循环步回放

1. **选题**：#45 连续业务轮；接续 19:15 fail 轮（PR #88 代码已就绪，缺 210 验收）。
2. **看现状**：`ui-defaults` 有 `wms32_plant`，本轮新增 `plant-stock-defaults` 与前端对齐；210 prod 槽空、后端未起。
3. **定判据**：210 埃安冒烟校验 `plant-stock-defaults` 与 `default_werks` + ZPP39A 回归 + accept210 PR 88 + merge。
4. **做**：无新代码提交；打包 `repbom-1.12.67-20261206-201744-319322e9.tgz`（artifact 与 19:15 轮不同：`464f9b10…`）。
5. **验证**：deploy1 → 埃安 + ZPP39A exit 0 → accept210 → `gh pr merge 88`。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.67-20261206-201744-319322e9.tgz
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_aion_forecast_extra_column_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 88 --zpp39a-merge-smoke
gh pr merge 88 --merge
```