# 运行 · 2026-12-06 13:53 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第三十一片：力达超市模块展示名读 `company_name`；`display-defaults` 只读 API 与冒烟（PR [#83](https://github.com/louie28lee/REPBOM/pull/83)） |
| 意义 | 盘点公司名散点含厂区超市：`/status` 的 entity 名与模块注册标题须与 `instance-boundary.company_name` 同源；验收须在真实 `/api/lida-supermarket/display-defaults` 核对 `module_title` 与 `entity_name` |
| PR | https://github.com/louie28lee/REPBOM/pull/83（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | v1.12.61 · `b7098e2d521920277c2813de8296a72096400586` · `artifact_id=a56664cf5309a00e6598062894bab39a`；`delivery_ready`；`smoke_lida_supermarket_display_boundary` module_title=力达超市 entity_name=盐盘力达超市（厂区内）；ZPP39A rules 1.0.1 ids_echoed；回执 `deployment/receipts/210-accept-210-5173-a56664cf5309a00e6598062894bab39a.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由；#45 下一批：工厂 1000/2000 历史散点、mcp-control-plane 余下字面量 |

## 预测 vs 实际

- **预测**：v1.12.61 打包 → `deploy1` → 超市展示名冒烟 + ZPP39A 回归 → `accept210 --accept-pr 83` → merge；最可能卡在 apitest 无 `lida_supermarket` 模块权限或路由未注册；存量 `internal-deploy-210.js`。
- **实际**：与预测一致。**偏差**：无。

## 循环步回放

1. **选题**：#45 连续业务轮；#28 复述外部路由卡点，不造 SAP 案例。
2. **看现状**：`lida_supermarket` status 内联 f-string 读 `company_name`，缺只读 API 供验收；上一片 PR #82 已合 main。
3. **定判据**：210 超市展示名冒烟 + accept210 PR 83 + merge；运行身份 SHA `b7098e2d`（包 manifest）。
4. **做**：分支 `feat/issue45-lida-supermarket-display-20261206`；抽出 `lida_supermarket_display` 工具函数。
5. **验证**：`repbom-1.12.61-20261206-135116-b7098e2d.tgz` → deploy1 → 超市冒烟 + ZPP39A exit 0 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_lida_supermarket_display_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.61-20261206-135116-b7098e2d.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 83 --zpp39a-merge-smoke
gh pr merge 83 --merge
```