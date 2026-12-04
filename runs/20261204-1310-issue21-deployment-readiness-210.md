# 运行 · 2026-12-04 13:10 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#21](https://github.com/louie28lee/REPBOM/issues/21) 结构优化：交付时同查应用版本与数据库 · [PR #31](https://github.com/louie28lee/REPBOM/pull/31) |
| 意义 | 避免「HTTP 200 / 版本已升」误当 ZPP39A 库就绪；验收一次读取制品 SHA、PG 只读迁移预检与激活规则版本，为 #28 下一步 SAP 只读联调打底 |
| PR | https://github.com/louie28lee/REPBOM/pull/31 （已合并；升版 `36919d35` v1.12.18） |
| 210.5173 | **pass** |
| 证据 | `build-info`: 1.12.18 / `36919d35c6ebc51fa365fc6273ffe3ee568ce1ce`; `deployment-readiness`: `delivery_ready=true`, `migration_ready=true`, `routing_rules_version=1.0.1`, `target_database` repbom ok; 5173+docs=200; OpenAPI 含 `GET /api/build-info/deployment-readiness` |
| 新坑 | 无 |
| 备注 | 未碰 253/SAP 写/镜像库 DDL。#28 仍缺核准 S4D/300→210 只读预览路由（见 `docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`）；不建临时通道 |

## 循环步回放

1. **选题**：优先结构优化 #21（#28 当轮明确要求不重复仅版本冒烟部署）。
2. **看现状**：对照 PITFALLS；#26 已有制品身份与 CLI `--precheck`，但交付回执仍分散。
3. **定判据**：合并 PR + v1.12.18 + deploy1 210.5173 + `deployment-readiness` 可读且与业务一致。
4. **做**：独立 worktree `REPBOM-wt-issue21`；新增 `collect_deployment_readiness` + 单测；merge #31；bump/package/deploy。
5. **验证**：见上表证据；`delivery_ready` 与激活规则 1.0.1 同次回执。
6. **案例记录**：本文件 + RUNS.md + PR #31 评论。

## 命令摘要

```text
gh pr merge 31 --merge
node scripts/bump-version.js 1.12.18 && git commit/push
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package .../repbom-1.12.18-20261204-130346-36919d35.tgz
curl http://172.17.15.210:8000/api/build-info/deployment-readiness
```