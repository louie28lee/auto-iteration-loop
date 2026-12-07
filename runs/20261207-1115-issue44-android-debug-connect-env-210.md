# 运行 · 2026-12-07 11:15 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#44](https://github.com/louie28lee/REPBOM/issues/44) 第十片：`ANDROID_DEBUG_TABLET_IP` / 测试局域网主机去内网默认与只读验收 API（PR [#102](https://github.com/louie28lee/REPBOM/pull/102)） |
| 意义 | 审计表 `172.16.49.97` / `android_debug` 活代码默认须移除；210 可只读核对平板 IP 与 test-lan 来自 `prod.env`，与设备网络 API 同源 |
| PR | https://github.com/louie28lee/REPBOM/pull/102（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | `source_sha=2ac2592e4a2c36bf92e6de530c1f6aa534523e35` · `artifact_id=36aa87899b371c1b211d4f7078b93a98` · `delivery_ready=true`；`smoke_android_debug_connect_boundary` + #44 九片回归 + ZPP39A exit 0；回执 `deployment/receipts/210-accept-210-5173-36aa87899b371c1b211d4f7078b93a98.json` |
| 新坑 | 无（陈旧 `deploy.lock` 无进程持有时可 `rm`，来源本轮首次 deploy 被并发锁挡） |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由（`instances/cnld/CASES.md`）；下一片可继续 #44 第 2 节余地址或 #45 工厂散点 |

## 预测 vs 实际

- **预测**：打包 → deploy1 → android 冒烟要求 `configured=true` → 最可能卡 210 `prod.env` 缺 `ANDROID_DEBUG_TABLET_IP`（与第九片 IE 内核相同）→ env 补全 + redeploy → #44 九片回归 → accept210 PR 102 → merge；存量 `internal-deploy-210.js`。
- **实际**：首次冒烟 `configured=false` 如预测；清除无 PID 的陈旧 `deploy.lock` 后 deploy 成功；SSH 追加 android 环境变量后 **再次 deploy1** 通过。**偏差**：除 env 补全外，本轮还清了上一轮遗留的 deploy 锁才完成首次 deploy（可逆运维步，非功能回退）。

## 循环步回放

1. **选题**：#44 接 PR #101 后安卓调试第十片；连续轮为 #44 结构优化业务证据，非交付工具连修；#28 复述外部路由证据卡点。
2. **看现状**：`android_debug` / `AndroidDebug.vue` 仍写死 `172.16.49.97` 与 `172.17.15.253`；main 已合 PR #101。
3. **定判据**：210 `android-debug-connect-defaults` + device-network 同源 + #44 九片回归 + ZPP39A + accept210 PR 102 + merge。
4. **做**：分支 `feat/issue44-android-debug-connect-env-20261207` · `2ac2592e` · v1.12.80。
5. **验证**：`repbom-1.12.80-20261207-111031-2ac2592e.tgz` → deploy1 → prod.env 补 ANDROID_DEBUG → redeploy → 全套冒烟 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`；`suda210-address-env.defaults` 补 android 行。

## 命令摘要

```text
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.80-20261207-111031-2ac2592e.tgz
# 210 prod.env 补 ANDROID_DEBUG_* 后再次 deploy1
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_android_debug_connect_boundary.py
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 102 --zpp39a-merge-smoke
gh pr merge 102 --merge
```