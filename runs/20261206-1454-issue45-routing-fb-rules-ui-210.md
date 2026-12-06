# 运行 · 2026-12-06 14:54 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第三十二片：前后道规则 UI 文案与 SAP 事务名读实例对象表；`ui-defaults` 只读 API 与冒烟（PR [#84](https://github.com/louie28lee/REPBOM/pull/84)） |
| 意义 | 盘点仍标 ZPP39A 事务名为待处理侧:UI 面板标题须与 `instance-boundary` 的 `default_routing_rules_title` 及 `sap_objects.routing_*` 同源，验收须在真实 `/api/routing-fb-rules/ui-defaults` 核对 |
| PR | https://github.com/louie28lee/REPBOM/pull/84（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | v1.12.62 · `ec5fffc2e13056877071881c49bfa8a05c22b571` · `artifact_id=4abc3f53d8abbce9902ea28c161f9d74`；`delivery_ready`；`smoke_routing_fb_rules_ui_boundary` title=ZPP39A前后道规则 tx=ZPP39A；ZPP39A rules 1.0.1 ids_echoed；回执 `deployment/receipts/210-accept-210-5173-4abc3f53d8abbce9902ea28c161f9d74.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由；#45 下一批：工厂 1000/2000 历史散点、aion 附加列默认配置 |

## 预测 vs 实际

- **预测**：v1.12.62 打包 → `deploy1` → `smoke_routing_fb_rules_ui_boundary` + ZPP39A 回归 → `accept210 --accept-pr 84` → merge；最可能卡在 apitest 无 `process_prepare` 查看权或新路由未注册；存量 `internal-deploy-210.js`。
- **实际**：与预测一致。**偏差**：无。

## 循环步回放

1. **选题**：#45 连续业务轮；#28 复述外部路由卡点，不造 SAP 案例。
2. **看现状**：第十六片已让前端 onMounted 读配置，但缺 210 可核对只读 API；上一片 PR #83 已合 main。
3. **定判据**：210 前后道 UI 冒烟 + accept210 PR 84 + merge；运行身份 SHA `ec5fffc2`（包 manifest）。
4. **做**：分支 `feat/issue45-routing-fb-rules-ui-defaults-20261206`；`GET /ui-defaults` 与前端面板同源。
5. **验证**：`repbom-1.12.62-20261206-145408-ec5fffc2.tgz` → deploy1 → UI 冒烟 + ZPP39A exit 0 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_routing_fb_rules_ui_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.62-20261206-145408-ec5fffc2.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 84 --zpp39a-merge-smoke
gh pr merge 84 --merge
```