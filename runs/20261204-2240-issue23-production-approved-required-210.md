# 运行 · 2026-12-04 22:40 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#23](https://github.com/louie28lee/REPBOM/issues/23) 结构优化：`REPBOM_NODE_ROLE=production` 无批准集合拒绝迁移写入（PR [#38](https://github.com/louie28lee/REPBOM/pull/38)） |
| 意义 | 承接 #35 批准集合：生产执行入口 fail-closed，防止运维在 253 上无 `--approved-versions` 直接跑通用 runner（#18 越界类反例） |
| PR | https://github.com/louie28lee/REPBOM/pull/38（已 MERGED → `main`） |
| 210.5173 | **pass** |
| 证据 | v1.12.24 · `5f405d85175b70c7609a3c4c0d63acdc84f6508f` · `artifact_id=aa9564ba1ce756d28a0d250fe8aeb4a1`；`deployment_readiness_snapshot.delivery_ready=true`；C3a exit 0；单测 13 项含 production 拒绝路径 |
| 新坑 | 无 |
| 备注 | 未跑 253 / SAP 写；production 门禁在 210（development）由单测覆盖，现场 ZPP39A 冒烟证回归。下步：#28 须核准 S4D/300→210 路由后才可 SAP 腿；#23 253 运维入口接线仍待人授权生产窗 |

## 预测 vs 实际

- **预测**：`deploy1` 一次升版至 1.12.24；accept210 `--accept-pr 38` + C3a pass；合 main；#28 仍不造 SAP 案例。
- **实际**：与预测一致。**偏差**：无。

## 循环步回放

1. **选题**：#21/#37 已合且 210 已 1.12.23；#28 无核准路由；选 #23 下一步 production fail-closed（结构优化）。
2. **看现状**：#35 已有 `plan_migration_execution`；生产节点仍可无批准集合走全量 pending（对照 issue 假设）。
3. **定判据**：210 deploy1 + accept210 + readiness + C3a；单测证明 `production_requires_approved_versions` 零写入。
4. **做**：`run_pg_migrations.py` 生产闸 + 2 项 mock 单测；v1.12.24；PR #38。
5. **验证**：package → deploy1 → accept210 → curl → C3a → merge #38。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
python3 -m unittest backend.tests.test_pg_migration_precheck backend.tests.test_run_pg_migrations_readonly_list
node scripts/test-deploy-target-gate.js
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.24-20261204-223740-5f405d85.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 38 --zpp39a-merge-smoke
curl -sS http://172.17.15.210:5173/api/build-info
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
gh pr merge 38 --merge
```