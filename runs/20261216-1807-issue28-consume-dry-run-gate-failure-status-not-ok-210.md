# 20261216-1807 · issue #28 · ZPP39A 干跑闸失败路径 status 不得为批 ok 显式闸

## 选题与意义

- **选题**：**#28** 递进 PR #193（承接 PR #192 merged）。
- **意义**：槽上验收 `consume_dry_run_gate_failure_status_not_ok_coherence`，在 `api_ok=false` 时 `consume.status` 不得为批级 `ok`；SAP 真实联调仍等外部路由证据。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | deploy1 `28d4614f` v2.0.13 → 冒烟 → accept210 → merge #193 |
| 最可能卡 | 无 |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py` |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/193（已合并）
- `source_sha=28d4614f7e424a9eaad13ef90074569ddd1d3db5` · `artifact_id=1fb2da6c70ab6c9269cd609df7bfadc1`
- 签收：`deployment/receipts/210-accept-210-5173-1fb2da6c70ab6c9269cd609df7bfadc1.json`

## 验证

- **C3/C4/C5**：210 pass；`--accept-pr 193`

## 偏差

无。

## 备注

整理轮 `1453` 补落盘（D3）。