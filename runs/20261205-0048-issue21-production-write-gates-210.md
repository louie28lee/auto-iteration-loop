# 运行 · 2026-12-05 00:48 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#21](https://github.com/louie28lee/REPBOM/issues/21) + [#23](https://github.com/louie28lee/REPBOM/issues/23)：`deployment-readiness` 只读暴露生产写入门禁（PR [#40](https://github.com/louie28lee/REPBOM/pull/40)） |
| 意义 | 交付核对时除「库/迁移/规则就绪」外，同批可见生产 fail-closed 策略与 env 是否已配置批准项，避免 253 执行前误配 |
| PR | https://github.com/louie28lee/REPBOM/pull/40（已 MERGED → `main`） |
| 210.5173 | **pass** |
| 证据 | v1.12.26 · `85e18b2a01be20a9c36d2518ee722309e4ca6395` · `artifact_id=d38c711c4f0ab45e094f56d63d882365`；`production_write_gates.node_role=development` + `fail_closed_on_production_*=true`；C3a + accept210 exit 0 |
| 新坑 | 无 |
| 备注 | 未跑 253 / SAP 写；#28 SAP 腿仍待核准路由。下步：#28 只读联调或 #23 issue 收口文档 |

## 预测 vs 实际

- **预测**：小改 readiness 聚合层；deploy1 一次升版；accept210 与 C3a 仍 pass；210 上 gates 为 development 策略展示。
- **实际**：与预测一致。**偏差**：无。

## 循环步回放

1. **选题**：#39 已合且 210 已 v1.12.25；优先结构优化 #21，承接 #23 门禁在回执中的可读性。
2. **看现状**：PITFALLS「HTTP 200 ≠ 交付」；#23 迁移/种子闸门已在代码，回执未单独列出。
3. **定判据**：210 deploy1 + accept210 `--accept-pr 40` `--zpp39a-merge-smoke`；curl 须见 `data.production_write_gates`；合 main。
4. **做**：`collect_production_write_gates_readonly()`；accept210 快照加 `production_node_role`；v1.12.26。
5. **验证**：package → deploy1 → curl → accept210 → merge #40。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
cd backend && python3 -m unittest tests.test_deployment_readiness
node scripts/test-deploy-target-gate.js
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.26-20251205-004554-85e18b2a.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 40 --zpp39a-merge-smoke
curl -sS http://172.17.15.210:5173/api/build-info/deployment-readiness
gh pr merge 40 --merge
```