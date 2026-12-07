# 运行 · 2026-12-07 10:08 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#44](https://github.com/louie28lee/REPBOM/issues/44) 第九片：`CAD_KERNEL_BASE` / `IE_KERNEL_HOST` 去内网默认与只读验收 API（PR [#101](https://github.com/louie28lee/REPBOM/pull/101)） |
| 意义 | 审计表 `172.17.2.19:17833` 活代码默认须移除；210 可只读核对 IE CAD 转换内核基址来自 `prod.env`，DWG 转换不再静默内嵌 CNLD 地址 |
| PR | https://github.com/louie28lee/REPBOM/pull/101（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | `source_sha=470b93e5e6b084032606f033cbffd3141277b254` · `artifact_id=88ab29b1359a1c44655e4680f5e6b0cc` · `delivery_ready=true`；`smoke_ie_kernel_connect_boundary` + #44 八片回归 + ZPP39A exit 0；回执 `deployment/receipts/210-accept-210-5173-88ab29b1359a1c44655e4680f5e6b0cc.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由（`instances/cnld/CASES.md` 三件事已满足复述）；本轮为 #44 结构优化业务证据 |

## 预测 vs 实际

- **预测**：打包 → deploy1 → ie-kernel 冒烟要求 `configured=true` → 最可能卡 210 `prod.env` 缺 `CAD_KERNEL_BASE`（与第七片 MinIO 相同）→ env 补全 + redeploy → #44 八片回归 → accept210 PR 101 → merge；存量 `internal-deploy-210.js`。
- **实际**：首次冒烟 `configured=false` 如预测；SSH 追加 `CAD_KERNEL_BASE` 后 **再次 deploy1** 通过（WARN 字面量与槽上 env 一致）。**偏差**：绕过方式与 PR #99 第七片相同（验收槽 env 补全 + 同包 redeploy）。

## 循环步回放

1. **选题**：#44 接 PR #100 后 IE CAD 内核第九片；连续轮为 #44/#45 实例边界片，非交付工具连修；#28 复述外部路由证据卡点。
2. **看现状**：`ie_glutton_graph/kernel_client` 仍默认 `http://172.17.2.19:17833`；main 已合 PR #100。
3. **定判据**：210 `ie-kernel-connect-defaults` + #44 八片回归 + ZPP39A + accept210 PR 101 + merge。
4. **做**：分支 `feat/issue44-ie-kernel-connect-env-20261207` · `470b93e5` · v1.12.79。
5. **验证**：`repbom-1.12.79-20261207-100617-470b93e5.tgz` → deploy1 → prod.env 补 CAD_KERNEL → redeploy → 全套冒烟 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`；`suda210-address-env.defaults` 补 CAD_KERNEL 行。

## 命令摘要

```text
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.79-20261207-100617-470b93e5.tgz
# 210 prod.env 补 CAD_KERNEL_BASE 后再次 deploy1
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_ie_kernel_connect_boundary.py
# … #44 八片回归 + smoke_zpp39a_routing_preview.py
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 101 --zpp39a-merge-smoke
gh pr merge 101 --merge
```