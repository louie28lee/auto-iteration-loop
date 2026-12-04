# 运行 · 2026-12-04 19:27 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#23](https://github.com/louie28lee/REPBOM/issues/23) / [#26](https://github.com/louie28lee/REPBOM/issues/26) 迁移执行批准集合门禁（PR [#35](https://github.com/louie28lee/REPBOM/pull/35)） |
| 意义 | 复现 #18「只批 0007 却顺带执行 0003–0005」类越界：显式批准集合外待执行存在时 runner 零写入拒绝，承接交付路线人闸 2 的精确批准范围 |
| PR | https://github.com/louie28lee/REPBOM/pull/35（已 MERGED → `main` `ed569d23`） |
| 210.5173 | **pass** |
| 证据 | v1.12.21 · `cdd6e2e579afab14711c756f5727fc03abda7c44` · `artifact_id=275c0b74da60af129a7b8293a9d184fa`；C3a exit 0；accept210 回执 `275c0b74` · `pr:35` |
| 新坑 | 无 |
| 备注 | 未跑 253 / SAP 写；#28 SAP 腿仍缺核准 S4D/300→210 路由。下步：253 执行入口接线批准集合 + #28 路由证据 |

## 预测 vs 实际

- **预测**：Mac 执行器 SSH 打包 deploy1 一次成功；C3a 与 accept210 同判据通过；合 main 后 210 `source_sha` 仍为制品 `cdd6e2e5` 而非 merge SHA。
- **实际**：与预测一致。**偏差**：无。

## 循环步回放

1. **选题**：结构优化 #23（#26 交付路线子卡）；#28 SAP 腿无核准路由不造案例。
2. **看现状**：`run_pg_migrations.py` 已有 `--precheck` 只读；`--dry-run` 仍可能建台账（PITFALLS 未要求本轮改）。
3. **定判据**：210 deploy1 + accept210 `--accept-pr 35` `--zpp39a-merge-smoke` + C3c 合 main。
4. **做**：`plan_migration_execution` + CLI `--approved-versions`；单测 9 项；PR #35。
5. **验证**：`deploy1` → `accept210` → `curl build-info` → C3a → `gh pr merge 35`。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
python3 -m unittest tests.test_pg_migration_precheck
node scripts/test-deploy-target-gate.js
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.21-20261204-192647-cdd6e2e5.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 35 --zpp39a-merge-smoke
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
gh pr merge 35 --merge
```