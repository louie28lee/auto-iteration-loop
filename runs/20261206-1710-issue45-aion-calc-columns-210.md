# 运行 · 2026-12-06 17:10 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第三十四片：埃安预示运算列 `calc-columns` 总库存公式读实例 `company_name`；`calc-column-defaults` 只读 API 与冒烟（PR [#86](https://github.com/louie28lee/REPBOM/pull/86)） |
| 意义 | 第三十三片已对齐特征码附加列；运算列「总库存」公式仍写死「广州力达」，换实例时首次运算列须与 `instance-boundary.company_name` 同源，并在 210 可核对 |
| PR | https://github.com/louie28lee/REPBOM/pull/86（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | v1.12.65 · `223384e59b718cb4eb4f1e17dbe0edd4989d909c` · `artifact_id=fbcb3819f6d9152a6d3273a94f8bcc0a`；`delivery_ready`；埃安冒烟 `calc_stock_formula` 含 `广州力达`（`company_name=力达`）；ZPP39A rules 1.0.1 ids_echoed；回执 `deployment/receipts/210-accept-210-5173-fbcb3819f6d9152a6d3273a94f8bcc0a.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由；#45 下一批：工厂散点、MCP 历史任务地址字面量 |

## 预测 vs 实际

- **预测**：v1.12.65 打包 → `deploy1` → 扩展埃安冒烟 + ZPP39A 回归 → `accept210 --accept-pr 86` → merge；最可能卡 apitest 登录或新路由 404；存量 `internal-deploy-210.js`。
- **实际**：部署与 API 一次通过；埃安冒烟首轮误把 CNLD 正确结果「广州力达」当硬编码 FAIL，同 PR 修冒烟判据后通过。**偏差**：冒烟须用 `expected_col=广州{company_name}` 判公式片段，不能排斥「广州力达」字面量；运行身份 SHA `223384e5`（功能提交，Smoke 修复 `8885d967` 未重打包）。

## 循环步回放

1. **选题**：#45 连续业务轮；接续第三十三片笔记中的运算列散点；#28 复述外部路由卡点。
2. **看现状**：`calc-columns.default.json` 公式含「广州力达」；前端仅从 `public` 拉静态 JSON。
3. **定判据**：210 `calc-column-defaults` 总库存 formula 与 `ui-defaults` 广州列一致 + ZPP39A 回归 + accept210 PR 86 + merge。
4. **做**：分支 `feat/issue45-aion-calc-columns-boundary-20261206`；`backend/config/aion_calc_columns.default.json` + API + 前端优先加载。
5. **验证**：`repbom-1.12.65-…-223384e5.tgz` → deploy1 → 埃安 + ZPP39A exit 0 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_aion_forecast_extra_column_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.65-20261206-170308-223384e5.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 86 --zpp39a-merge-smoke
gh pr merge 86 --merge
```