# 运行 · 2026-12-05 17:31 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第十二片：APS 排产、埃安预示、华望 WLZSJ 宇宙默认工厂读实例配置（PR [#64](https://github.com/louie28lee/REPBOM/pull/64)） |
| 意义 | 排产 SAP 工单、埃安 WMS/WLZSJ 与华望八位码宇宙在未传 plant 时与 `DEFAULT_WERKS` 一致，继续削硬编码 `1000` |
| PR | https://github.com/louie28lee/REPBOM/pull/64（已 MERGED → `main`） |
| 210.5173 | **pass** |
| 证据 | v1.12.42 · `ed2d3e8bed80be544a8f54d41bae5a20110b4bc6` · `artifact_id=76aedeb321f520811034bb0412a3492d`；`smoke_instance_boundary` werks=1000 company=力达；ZPP39A rules 1.0.1 ids_echoed；回执 `210-accept-210-5173-76aedeb32….json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡 S4D/300→210 只读预览路由证据；#45 下一批：`sap_length_correct`、`nissan_forecast_service`、公司名字面量散点、mcp 旧探针 |

## 预测 vs 实际

- **预测**：三处服务改默认工厂 → `package-internal-deploy` → `deploy1` → `smoke_instance_boundary` + ZPP39A → `accept210 --accept-pr 64` → merge；最可能卡在远端 npm 安装或健康检查；存量 `internal-deploy-210.js`。
- **实际**：与预测一致。**偏差**：无。

## 循环步回放

1. **选题**：#45 OPEN（业务片）；上轮 #62 已合；#28 复述外部路由卡点。
2. **看现状**：盘点待处理含 `aps_service`、`aion_forecast_service`、`huawang_wlzsj_universe`。
3. **定判据**：210 `smoke_instance_boundary` + ZPP39A + accept210 PR 64 + merge。
4. **做**：分支 `feat/issue45-aps-aion-huawang-werks-20261205` · v1.12.42 · `ed2d3e8b`。
5. **验证**：`repbom-1.12.42-20261205-173105-ed2d3e8b.tgz` → deploy1 → smoke exit 0 → accept210 → `gh pr merge 64`。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_instance_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.42-20261205-173105-ed2d3e8b.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 64 --zpp39a-merge-smoke
gh pr merge 64 --merge --delete-branch
```