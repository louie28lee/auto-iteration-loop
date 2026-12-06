# 运行 · 2026-12-06 16:02 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第三十三片：埃安预示广州附加列默认与 `feature-codes` 读实例 `company_name`；`ui-defaults` / `feature-code-defaults` 只读 API 与冒烟（PR [#85](https://github.com/louie28lee/REPBOM/pull/85)） |
| 意义 | 盘点「公司名力达其余散点」含埃安预示默认特征码里写死的「广州力达」；换实例部署时首次规则须与 `instance-boundary.company_name` 同源，且须在 210 真实 API 可核对 |
| PR | https://github.com/louie28lee/REPBOM/pull/85（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | v1.12.64 · `d3484104076046b9a31cafee03d48017afb435a1` · `artifact_id=a1556ae8d1d9ed6dd5fba80a860115f9`；`delivery_ready`；`smoke_aion_forecast_extra_column_boundary` guangzhou_extra_column=广州力达 wms32_plant=1000；ZPP39A rules 1.0.1 ids_echoed；回执 `deployment/receipts/210-accept-210-5173-a1556ae8d1d9ed6dd5fba80a860115f9.json` |
| 新坑 | 无（本轮已绕过：验收槽后端树无 `frontend/public`，特征码模板改落 `backend/config/`） |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由，不造 SAP 案例；#45 下一批：工厂 1000/2000 历史散点、MCP 任务脚本地址字面量 |

## 预测 vs 实际

- **预测**：v1.12.63 打包 → `deploy1` → `smoke_aion_forecast_extra_column_boundary` + ZPP39A 回归 → `accept210 --accept-pr 85` → merge；最可能卡 apitest 登录或新路由未注册；存量 `internal-deploy-210.js`。
- **实际**：v1.12.63 部署后埃安冒烟在 `feature-code-defaults` 空列表失败（后端只读 `frontend/public` 路径在 210 不存在）。同 PR 增 `backend/config/aion_feature_codes.default.json` 升 v1.12.64 后通过。**偏差**：绕过了部署树路径假设；运行身份 SHA `d3484104`（非首轮 `d44b0bbc`）。

## 循环步回放

1. **选题**：#45 连续业务轮；上一片笔记指向 aion 附加列；#28 复述外部路由卡点。
2. **看现状**：前端占位已用 `getCompanyName()`，但 `feature-codes.default.json` 仍硬编码广州力达；缺 210 只读 API。
3. **定判据**：210 埃安附加列冒烟 + ZPP39A 回归 + accept210 PR 85 + merge。
4. **做**：分支 `feat/issue45-aion-forecast-extra-column-defaults-20261206`；API + 前端优先后端默认规则。
5. **验证**：`repbom-1.12.64-…-d3484104.tgz` → deploy1 → 埃安 + ZPP39A exit 0 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_aion_forecast_extra_column_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.64-20261206-160023-d3484104.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 85 --zpp39a-merge-smoke
gh pr merge 85 --merge
```