# 运行 · 2026-12-04 20:32 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#26](https://github.com/louie28lee/REPBOM/issues/26) 交付路线：`--list`/`--dry-run` 不隐式建台账（PR [#36](https://github.com/louie28lee/REPBOM/pull/36)） |
| 意义 | #18 人闸 2 要求「预检只读、不得 list/dry-run 初始化 schema_migrations」；堵住授权包生成前被运维习惯误带 DDL 台账的路径 |
| PR | https://github.com/louie28lee/REPBOM/pull/36（已 MERGED → `main`） |
| 210.5173 | **pass** |
| 证据 | v1.12.22 · `1bd05836714fdd2050adeef1ac4d58d4ad1b3fe3` · `artifact_id=5ae9e46395a6db6b04994f64ec4e5a86`；C3a exit 0；accept210 回执 `5ae9e463` · `pr:36` |
| 新坑 | 无 |
| 备注 | 未跑 253 / SAP 写；#28 SAP 腿仍待核准 S4D/300→210 路由。下步：253 执行入口接线 `--approved-versions` 或 #28 路由证据 |

## 预测 vs 实际

- **预测**：Mac 执行器一次 `deploy1`；C3a + accept210 同前序判据；单测 mock 覆盖无台账 list/dry-run。
- **实际**：与预测一致。**偏差**：无。

## 循环步回放

1. **选题**：结构优化 #26（#23/#35 已合 main）；#28 无核准路由不造 SAP 案例。
2. **看现状**：`--precheck` 已只读；`cmd_list`/`cmd_run(dry_run)` 仍 `ensure_tracking_table`（上轮 runs 已记待改）。
3. **定判据**：210 deploy1 + accept210 `--accept-pr 36` `--zpp39a-merge-smoke` + C3c 合 main；单测 11 项（含 2 项只读 list/dry-run）。
4. **做**：去除 list/dry-run 建表；dry-run 只读会话；PR #36 · v1.12.22。
5. **验证**：package → `deploy1` → `accept210` → `curl build-info` → C3a → `gh pr merge 36`。
6. **案例记录**：本文件 + `RUNS.md` + `PITFALLS.md` 一行。

## 命令摘要

```text
python3 -m unittest backend.tests.test_pg_migration_precheck backend.tests.test_run_pg_migrations_readonly_list
node scripts/test-deploy-target-gate.js
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.22-20261204-203047-1bd05836.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 36 --zpp39a-merge-smoke
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
gh pr merge 36 --merge
```