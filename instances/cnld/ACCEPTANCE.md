# CNLD 验收槽

方法在仓根 `PLAYBOOK.md` 第 C 节。这里只登记本实例的入口。整理轮：`runs/20261205-0034-dreaming-asset-boundary.md`。

| 项 | 值 |
|---|---|
| 验收槽 | `http://172.17.15.210:5173`（`suda210` 的 5173，不是生产 `suda253`） |
| 制品身份 | `GET /api/build-info` 的 `source_sha` 必须等于包 manifest |
| 就绪回执 | `GET /api/build-info/deployment-readiness`；`delivery_ready=true` 才算交付就绪。HTTP 200 不算。`accept210` 把 `deployment_readiness_snapshot` 写入回执（#21，`runs/20261204-2136`）。#21+#23 涉及生产门禁时再核 `deployment-readiness.data.production_write_gates`（`runs/20261205-0048`） |
| 运行记录字段 | `acceptance_210_5173` |

## 业务冒烟（案例 ZPP39A / #28 速达腿）

来源：`runs/20261204-1507-issue28-pr32-merge-210-smoke.md`（PR #32）· `runs/20261208-1140`–`2120`（PR #123–#131）· `runs/20261208-2325`–`runs/20261217-0449`（PR #132–#202）。

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
```

通过条件：`delivery_ready`；逐行 id 原样回传，工序 `0010` / `0020`；同会话 SAP 消费闸干跑 `write_called=false` 且下列干跑闸全部为真：`row_alignment`（含逐行 `id_echo`、`material_match`、`description_match`、`final_vornr_match`、`rules_version_match`、`prefix_match`、`level2_hit_match`、`level1_vornr_match`、`level2_reason_match`、`matched_level2_ids_match`、`preview_ok_match`、`preview_status_match`、`preview_message_match`、`preview_filtered_match`、`preview_business_anomaly_match`）、`binding_alignment`、`binding_keys_coherence`、`binding_header_coherence`、`binding_idnrk_coherence`、`binding_line_keys`、`binding_stlkn_order`、`binding_posnr_order`、`binding_posnr_alignment`、`preview_item_order`、`preview_vornr_order`、`preview_final_vornr_allowed_coherence`、`preview_rules_version_coherence`、`preview_material_coherence`、`preview_description_coherence`、`preview_prefix_coherence`、`consume_write_eligible_coherence`、`consume_row_status_suggest_coherence`、`consume_batch_status_ok_coherence`、`consume_dry_run_p_write_coherence`、`consume_dry_run_write_result_coherence`、`consume_dry_run_flag_coherence`、`consume_dry_run_write_called_coherence`、`consume_dry_run_ok_coherence`、`consume_dry_run_blocked_coherence`、`consume_dry_run_sap_leg_coherence`、`consume_dry_run_writable_coherence`、`consume_dry_run_sap_leg_suda_success_coherence`、`consume_dry_run_sap_leg_blocked_suda_gate_coherence`、`consume_dry_run_gate_failure_nested_coherence`、`consume_dry_run_gate_failure_status_message_coherence`、`consume_dry_run_gate_failure_dry_run_flag_coherence`、`consume_dry_run_gate_failure_dry_run_true_coherence`、`consume_dry_run_gate_failure_api_dry_run_true_coherence`、`consume_dry_run_gate_failure_write_eligible_coherence`、`consume_dry_run_gate_failure_sap_leg_coherence`、`consume_dry_run_gate_failure_binding_header_coherence`、`consume_dry_run_gate_failure_write_called_coherence`、`consume_dry_run_gate_failure_write_called_false_coherence`、`consume_dry_run_gate_failure_p_write_coherence`、`consume_dry_run_gate_failure_p_write_false_coherence`、`consume_dry_run_gate_failure_writable_coherence`、`consume_dry_run_gate_failure_writable_false_coherence`、`consume_dry_run_gate_failure_blocked_coherence`、`consume_dry_run_gate_failure_write_result_coherence`、`consume_dry_run_gate_failure_ok_coherence`、`consume_dry_run_gate_failure_top_ok_coherence`、`consume_dry_run_gate_failure_rows_coherence`、`consume_dry_run_gate_failure_rows_empty_coherence`、`consume_dry_run_gate_failure_status_coherence`、`consume_dry_run_gate_failure_status_nonempty_coherence`、`consume_dry_run_gate_failure_status_not_ok_coherence`、`consume_dry_run_gate_failure_message_nonempty_coherence`、`consume_dry_run_gate_failure_message_coherence`、`consume_dry_run_gate_failure_blocked_true_coherence`、`consume_dry_run_gate_failure_ok_false_coherence`、`consume_dry_run_gate_failure_top_ok_false_coherence`、`consume_dry_run_gate_failure_write_result_null_coherence`；成功消费路径须回显非空 `binding_header.parent_matnr`；`sap_leg_blocked=true`（获准 SAP 只读预览路由证据齐备前不得改为 false）。**不含** SAP S4D/300 真实 BOM 联调。

## 业务冒烟（案例 #53 打印套表每日上限）

来源：`runs/20261205-1002-issue53-invoice-daily-qty-210.md` · REPBOM PR #54。

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_invoice_assistant_daily_qty.py
```

通过条件：同数据 `row-assignments`，启用时出现换日（≥2 个业务日），停用时不换日。

## 签收

来源：`runs/20261204-1725-issue26-accept210-pr-binding-210.md`（PR #34）· `runs/20261204-2136-issue21-accept210-readiness-210.md`（PR #37）。

```text
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package <与 deploy 同一包> --accept-pr <本轮 PR 号> --zpp39a-merge-smoke
```

- 必须有数字 PR。无 `--accept-pr`（或 `REPBOM_ACCEPT_PR`）则拒绝，禁止默认填历史 PR 号。
- 冒烟基址与验收槽相同。
- 回执须含 `deployment_readiness_snapshot`。

## 部署与合并

- 只部署到 210 的验收槽（既有 `internal-deploy-210.js deploy1`）。不上 253。
- 签收通过后再 `gh pr merge`。合并提交 SHA 不得冒充 `source_sha`。来源：`runs/20261204-1824-issue26-pr34-merge-main-210.md` · `runs/20261204-1927-issue23-migration-approved-set-210.md`。
