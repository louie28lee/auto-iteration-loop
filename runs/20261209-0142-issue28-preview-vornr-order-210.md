# 运行 · 2026-12-09 01:42 +0800

| 字段 | 值 |
|---|---|
| 选题 | #28 SAP 消费闸预览 final_vornr 请求序单调 + 210 ZPP39A 冒烟（续验 PR #133） |
| 意义 | 同会话消费时工序号须随请求序递增，干跑可观测 preview_vornr_order，为核准 SAP 路由后的 ASSINCOM 对齐铺路 |
| PR | https://github.com/louie28lee/REPBOM/pull/133 |
| 210.5173 | pass |
| 证据 | build-info 1.12.110 source_sha=74b7d761f513760e5fb86f592f253f2c5e70b907 artifact_id=c4a95f335a6b99c41f40553d9705e90f delivery_ready=true rules_version=1.0.1; smoke exit 0（含 preview_vornr_order coherent）; receipt 210-accept-210-5173-c4a95f335a6b99c41f40553d9705e90f.json |
| 新坑 | 无 |
| 备注 | 代码已在 `74b7d761`；回退可用 1.12.109 artifact_id=5611d02a；SAP 腿仍卡外部路由证据 |

## 预测（动手前）

| 项 | 内容 |
|---|---|
| 结果 | 本节点可达 210，deploy1 后 source_sha=74b7d761，ZPP39A 冒烟与 accept210 PR 133 通过并合并 |
| 卡点 | accept210 未设 `SUDA_ACCEPT_HOST` 会拒跑（`DEPLOY_NODE_HOST_REQUIRED`） |
| 存量 | `internal-deploy-210.js` · `package-internal-deploy.js --skip-build` · 分支 `feat/issue28-preview-vornr-order-20261209` |

## 预测与实际偏差

上一轮 `runs/20261209-0030` 因执行器节点到 210 超时未部署；本轮在同一 Mac 工作区路由可达，**无代码 diff**，重打包 artifact_id 与 0030 不同（`c4a95f335a` vs `345fb8a8`）。绕过：accept210 须显式 `SUDA_ACCEPT_HOST=172.17.15.210`（与 deploy1 一致）。

## 原始尾段

```
选题 #28 开放业务案例，承接 PR #133 未完成的 210 验收。
打包 1.12.110 --skip-build → deploy1 → 冒烟 → accept210 --accept-pr 133 → merge PR #133。
```

## 本轮完成（工作轮 · #28）

**业务**：`preview_vornr_order_coherence` 已在 PR #133 合入；210 槽现网与 manifest 身份一致。

**验证**：ZPP39A 冒烟 exit 0；accept210 绑定 PR 133；main 已合并 PR #133。

**SAP 腿**：仍缺获准 S4D/300→210 只读预览路由（`instances/cnld/CASES.md`），未造联调案例。

```run-record
slug: issue28-preview-vornr-order-210-accept
topic: #28 SAP 消费闸预览 final_vornr 请求序单调 + 210 ZPP39A 冒烟（续验 PR #133）
meaning: 同会话消费时工序号须随请求序递增，干跑可观测 preview_vornr_order，为核准 SAP 路由后的 ASSINCOM 对齐铺路
pr: https://github.com/louie28lee/REPBOM/pull/133
acceptance_210_5173: pass
evidence: build-info 1.12.110 source_sha=74b7d761 artifact_id=c4a95f335a delivery_ready=true rules_version=1.0.1; smoke preview_vornr_order; receipt 210-accept-210-5173-c4a95f335a6b99c41f40553d9705e90f.json
pitfalls_added: 无
notes: 回退 1.12.109 artifact_id=5611d02a; SAP 路由证据未解除
```