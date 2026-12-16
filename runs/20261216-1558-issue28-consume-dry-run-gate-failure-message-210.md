# 20261216-1558 · issue #28 · ZPP39A 干跑闸失败路径 message 显式闸

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进 PR #191（承接 PR #190 merged）。
- **意义**：槽上验收 `consume_dry_run_gate_failure_message_coherence`，在 `api_ok=false` 时可观测失败路径 `consume.message` 与闸同源；SAP 真实联调仍等外部路由证据。
- **SAP 腿卡点（三件事）**：证据仍缺获准 SM59/HTTP→预览路由；解除须连接标识 + 真实 BOM 同会话对齐；本轮做不了 SAP 真实联调。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | 210 可达 → deploy1 `69d00c26` v2.0.11 → ZPP39A 冒烟含新闸 → accept210 → merge #191 |
| 最可能卡 | 无（承接 PR #190 后槽路由已通） |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py` |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/191（已合并）
- `source_sha=69d00c26cf379ae8b25b6d9f13e6929535944d94` · `artifact_id=a3d2b0cf4ee555d79a2a206be3199300`
- 包：`deployment/packages/repbom-2.0.11-20261216-155650-69d00c26.tgz`
- 签收：`deployment/receipts/210-accept-210-5173-a3d2b0cf4ee555d79a2a206be3199300.json`

## 验证

- **C3 冒烟**：exit 0；`delivery_ready=true`；`sap_leg_blocked=true`
- **C4 accept210**：`--accept-pr 191`

## 偏差

无。

## 备注

整理轮 `1453` 补落盘：Mac mini 工作轮已验合并，此前仅有签收回执、无 `runs/` 详情（`PLAYBOOK.md` D3）。