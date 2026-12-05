# 运行 · 2026-12-05 10:02 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#53](https://github.com/louie28lee/REPBOM/issues/53) 打印套表每日数量上限启用开关（PR [#54](https://github.com/louie28lee/REPBOM/pull/54)） |
| 意义 | 主理人 2026-11-24 意向：与「⑤数量拆分」同款的启用/记忆/停用保留值；不修 `or 15000` 吞掉合法 `0` 时导出换日行为错误 |
| PR | https://github.com/louie28lee/REPBOM/pull/54（已 MERGED → `main`） |
| 210.5173 | **pass** |
| 证据 | v1.12.35 · `98347005be063c3962ad1bf7c8c380839b823a90` · `artifact_id=fc13dabbb3437a60094010e0db82cff8`；`smoke_invoice_assistant_daily_qty`（启用双日 / 停用单日）+ `smoke_instance_boundary` exit 0；accept210 `210-accept-210-5173-fc13dabbb3437a60094010e0db82cff8.json`；前端 `/` HTTP 200 |
| 新坑 | 无 |
| 备注 | 未跑 253 / SAP 写；issue #53 原「主理人人验」由 210 API 同数据双态比对替代；#45 仍 OPEN 可续切 |

## 预测 vs 实际

- **预测**：前后端 `daily_qty_limit_enabled` + 修 falsy；`row-assignments` 同两行走 15000 阈值比对日期；deploy1 后 accept210 绑 PR 54；squash merge。
- **实际**：与预测一致。**偏差**：无。

## 循环步回放

1. **选题**：#45 第五片已合；接 label `自动迭代` 的 #53（Mac 循环登记项）。
2. **看现状**：对照 PITFALLS accept210 PR 绑定；读 `InvoiceAssistant.vue` ⑤ 开关范式。
3. **定判据**：`smoke_invoice_assistant_daily_qty.py` + `smoke_instance_boundary.py` + accept210 `--accept-pr 54` + merge。
4. **做**：分支 `feat/issue53-invoice-daily-qty-enabled-20261205`；单测 `test_invoice_assistant_daily_qty.py`。
5. **验证**：`repbom-1.12.35-20261205-095919-98347005.tgz` → deploy1 → 双冒烟 → accept210 → `gh pr merge 54 --squash`。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_invoice_assistant_daily_qty.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_instance_boundary.py
node scripts/package-internal-deploy.js --output deployment/packages/repbom-1.12.35-20261205-095919-98347005.tgz
node scripts/internal-deploy-210.js deploy1 --package …
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 54
gh pr merge 54 --squash
```