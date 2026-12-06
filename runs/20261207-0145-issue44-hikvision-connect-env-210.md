# 运行 · 2026-12-07 01:45 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#44](https://github.com/louie28lee/REPBOM/issues/44) 首片：海康 `HIKVISION_BASE_URL` 环境变量注入与只读验收 API（PR [#93](https://github.com/louie28lee/REPBOM/pull/93)） |
| 意义 | 考勤排班/同步此前静默回退 `172.16.47.253`；#44 要求地址只从环境变量读且缺失时可见，210 须能只读核对基址已配置 |
| PR | https://github.com/louie28lee/REPBOM/pull/93（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | v1.12.72 · `source_sha=96825b2ed903e6a48a26ad7e9a2cfc33f0fe3eb6` · `artifact_id=164620a29810e776cb69e589ce68477e` · `delivery_ready=true`；`smoke_hikvision_connect_boundary` + 考勤标题 + ZPP39A exit 0；回执 `deployment/receipts/210-accept-210-5173-164620a29810e776cb69e589ce68477e.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由；210 `prod.env` 补 `HIKVISION_BASE_URL` 见 `instances/cnld/suda210-address-env.defaults` |

## 预测 vs 实际

- **预测**：v1.12.72 打包 → deploy1 → 海康/考勤/ZPP39A 冒烟 → accept210 PR 93 → merge；最可能卡 210 未显式配置 `HIKVISION_BASE_URL`；存量 `internal-deploy-210.js`。
- **实际**：deploy 后海康冒烟首次因 `prod.env` 无变量失败；在 210 `shared/config/prod.env` 写入 `HIKVISION_BASE_URL` 并 redeploy1 后通过；冒烟脚本 `delivery_ready` 判据写错一层，同轮 commit `c93ef5e7` 修正。**偏差**：预测卡点发生——绕过方式为验收槽 `prod.env` 补键 + 再部署；另修正冒烟嵌套 `data.delivery_ready` 读取。

## 循环步回放

1. **选题**：#45 第四十片已合；开放结构优化 #44 接海康地址一片（业务/runtime 连接路径，非纯交付工具）。
2. **看现状**：`attendance_scheduling_service` 与 6 支同步脚本硬编码默认 IP；#28 复述外部路由卡点。
3. **定判据**：210 `hikvision-connect-defaults` 显示 `configured=true` + 回归考勤标题/ZPP39A + accept210 PR 93 + merge。
4. **做**：分支 `feat/issue44-hikvision-connect-env-20261207` · `96825b2e` / `c93ef5e7`。
5. **验证**：`repbom-1.12.72-20261207-013528-96825b2e.tgz` → deploy1 → 冒烟 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.72-20261207-013528-96825b2e.tgz
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_hikvision_connect_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_attendance_report_title_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 93 --zpp39a-merge-smoke
gh pr merge 93 --merge
```