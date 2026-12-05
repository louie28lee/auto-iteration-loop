# 运行 · 2026-12-06 07:32 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第二十五片：`lida_sm_daily_sync` 超市标签读 `company_name`；`smoke_instance_boundary` 校验 `default_routing_rules_title`（PR [#77](https://github.com/louie28lee/REPBOM/pull/77)） |
| 意义 | 盘点表仍列「力达」散点在历史日同步邮件主题；验收须证明实例边界 API 的路由标题与 `routing_transaction` 一致，避免前端/规则包标题与 SAP 事务名漂移 |
| PR | https://github.com/louie28lee/REPBOM/pull/77（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | v1.12.55 · `4ea891fc8cf7c2a73b70e80354786d1ece2cc116` · `artifact_id=8dd72a0aea71debb2fea43389a5907b0`；`delivery_ready`；`smoke_instance_boundary` routing_title=ZPP39A前后道规则；ZPP39A rules 1.0.1 ids_echoed；回执 `deployment/receipts/210-accept-210-5173-8dd72a0aea71debb2fea43389a5907b0.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由（缺 `docs/receipts` 可核对路由证据）；#45 下一批：历史 SQL 注释内 1000/2000、`fetch_shortage_mail` 等运维脚本样例、#43 凭据 |

## 预测 vs 实际

- **预测**：v1.12.55 打包 → `deploy1` → 双冒烟（`smoke_instance_boundary` 含 routing_title 新断言）→ `accept210 --accept-pr 77` → merge；最可能卡在 vite build 或 210 健康轮询；存量 `internal-deploy-210.js` + `smoke_instance_boundary` / `smoke_zpp39a_routing_preview`。
- **实际**：与预测一致。**偏差**：无。

## 循环步回放

1. **选题**：#45 连续业务轮（非交付工具连修）；#28 复述外部路由卡点，本轮不造 SAP 案例。
2. **看现状**：`CNLD_INSTANCE_BOUNDARY_AUDIT.md` 仍标 `lida_sm_daily_sync` 主题含「力达超市」；`RUNS.md` 上一片 #76。
3. **定判据**：210 双冒烟 + accept210 PR 77 + merge。
4. **做**：分支 `feat/issue45-lida-sm-company-routing-smoke-20261206` · 运行身份 SHA `4ea891fc`（包 manifest，非 merge commit）。
5. **验证**：`repbom-1.12.55-20261206-072904-4ea891fc.tgz` → deploy1 → smoke exit 0 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_instance_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.55-20261206-072904-4ea891fc.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 77 --zpp39a-merge-smoke
gh pr merge 77 --merge
```