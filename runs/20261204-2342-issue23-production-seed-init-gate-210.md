# 运行 · 2026-12-04 23:42 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#23](https://github.com/louie28lee/REPBOM/issues/23) 结构优化：生产节点未批准禁止 `ensure-seed`（PR [#39](https://github.com/louie28lee/REPBOM/pull/39)） |
| 意义 | 承接 #38 迁移 fail-closed：堵住生产侧空库经 UI/API 灌种子路径（#23「未批准 seed 即使库空也不运行」） |
| PR | https://github.com/louie28lee/REPBOM/pull/39（已 MERGED → `main`） |
| 210.5173 | **pass** |
| 证据 | v1.12.25 · `313e32fb426b926f9af1ef22f872244bfee10ca9` · `artifact_id=1970f73fa7f26e6187843541c5ee9101`；`deployment_readiness_snapshot.delivery_ready=true`；C3a `rules_version=1.0.1` line10/20 `0010`/`0020`；pytest 13 项含 production seed 拒绝/批准路径 |
| 新坑 | 无 |
| 备注 | 未跑 253 / SAP 写；production 种子闸在 210（development）由单测覆盖。下步：#28 仍缺核准 S4D/300→210 路由；#23 253 运维脚本接线待生产授权窗 |

## 预测 vs 实际

- **预测**：`deploy1` 升版至 1.12.25；accept210 `--accept-pr 39` + C3a pass；合 main；不造 SAP/空库现场案例。
- **实际**：与预测一致。**偏差**：无。

## 循环步回放

1. **选题**：#38 已合；#28 无核准路由不造案例；选 #23 下一门禁（ensure-seed）。
2. **看现状**：已有「有版本不覆盖」；缺 production 空库显式批准（`REPBOM_APPROVED_SEED_INIT`）。
3. **定判据**：210 deploy1 + accept210 + readiness + C3a；单测证 `production_requires_approved_seed_init` 零写入。
4. **做**：`routing_fb_rules_service` 生产闸 + 3 项 pytest；v1.12.25；PR #39。
5. **验证**：package → deploy1 → accept210 → curl → merge #39。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
PYTHONPATH=backend pytest backend/tests/test_routing_fb_rules_storage_status.py -q
python3 -m unittest backend.tests.test_pg_migration_precheck backend.tests.test_run_pg_migrations_readonly_list
node scripts/test-deploy-target-gate.js
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.25-20261204-234135-313e32fb.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 39 --zpp39a-merge-smoke
curl -sS http://172.17.15.210:5173/api/build-info
gh pr merge 39 --merge
```