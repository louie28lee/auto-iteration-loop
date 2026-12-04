# 运行 · 2026-12-05 03:05 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#44](https://github.com/louie28lee/REPBOM/issues/44) 内网地址配置注入（`172.16.23.238` 发布流 / 探测切片，PR [#47](https://github.com/louie28lee/REPBOM/pull/47)） |
| 意义 | CNLD 实例边界：发布协调与运维探测脚本不再写死协调机 IP，换实例时只改环境变量，避免静默沿用旧地址 |
| PR | https://github.com/louie28lee/REPBOM/pull/47（已 MERGED → `main`） |
| 210.5173 | **pass** |
| 证据 | v1.12.29 · `9a3ea05629390387663b253090063d918419f227` · `artifact_id=9ee74138ecc224fd6892e18616435a83`；C3a `smoke_zpp39a_routing_preview.py` exit 0（`rules_version=1.0.1` · 0010/0020 · ids_echoed）；accept210 回执含 `production_write_gates=fail_closed` |
| 新坑 | 无 |
| 备注 | 未跑 253 / SAP 写；`sap_bom_rfc.py` 等运行时路径本就有 `SAP_GATEWAY_*`，本轮仅 flow/probe 代表文件。下步：#44 同表 `SUDA_*_HOST` 或其它 issue #43/#45 切片 |

## 预测 vs 实际

- **预测**：纯脚本层改动，210 升版一次；ZPP39A 批量预览冒烟不受回归；deploy1 无 npm PATH 类新问题。
- **实际**：与预测一致。**偏差**：无。

## 循环步回放

1. **选题**：#23/#46 已合且 210 已 v1.12.28；选带 `自动迭代` 的 #44 第一可验切片。
2. **看现状**：`CNLD_INSTANCE_BOUNDARY_AUDIT` §2；PITFALLS 不写死 IP 与 accept210 PR 绑定已稳定。
3. **定判据**：`node scripts/test-instance-host-env.js` + deploy1 + accept210 `--accept-pr 47` `--zpp39a-merge-smoke` + merge main。
4. **做**：`release-flow-host.js` / `sap-gateway-url.js`；改 `flow-status.js`、`it01-backup.js`、`probe-routing-version-consistency.py`。
5. **验证**：package v1.12.29 → deploy1 → curl build-info → accept210 → `gh pr merge 47`。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
node scripts/test-instance-host-env.js
node scripts/test-deploy-target-gate.js
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.29-20261205-030400-9a3ea056.tgz
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 47 --zpp39a-merge-smoke
gh pr merge 47 --merge
```