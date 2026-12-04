# 运行 · 2026-12-04 14:05 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#28](https://github.com/louie28lee/REPBOM/issues/28) ZPP39A · 210 速达侧批量预览业务冒烟 · [PR #32](https://github.com/louie28lee/REPBOM/pull/32) |
| 意义 | 在 `deployment-readiness` 已通过后，用真实 API + 激活规则 1.0.1 证明逐行 `id`/`final_vornr`/`rules_version` 同次一致；为 SAP 只读联调留核准路由门槛，不重复空部署 |
| PR | https://github.com/louie28lee/REPBOM/pull/32 |
| 210.5173 | **pass**（现网 `36919d35` v1.12.18，本 PR 仅脚本，未升版） |
| 证据 | `build-info` + `deployment-readiness`：`delivery_ready=true`，`routing_rules_version=1.0.1`；`smoke_zpp39a_routing_preview.py` exit 0：`sap-line-10`→0010、`sap-line-20`→0020，id 原样回传；`5173/` 200 |
| 新坑 | 无 |
| 备注 | 未碰 253/SAP 写/镜像库 DDL。S4D/300→210 仍无获准路由证据，不建临时通道。回退：删脚本 PR 即可；下一步在路由证实后同脚本加 SAP 腿或并行收据 |

## 预测 vs 实际

- **预测**：210 已是 v1.12.18，本轮最可能卡在鉴权或素材未命中规则前缀；#28 SAP 腿可能无路由而无法做。
- **实际**：`apitest` 登录可用；3102+端子/护套用例与 #18 现场工序一致；SAP 腿按 issue 说明搁置，未尝试替代入口。**偏差**：无。

## 循环步回放

1. **选题**：优先 `自动迭代` #28（#21/#30 已在 RUNS 记 pass）。
2. **看现状**：对照 PITFALLS「禁止为空会话凑验收」「开放 Draft≠已部署」；读 #28 最新评论（13:33 不重复部署、待 S4D 路由）。
3. **定判据**：210 同次 `deployment-readiness` + authenticated 批量预览业务结果；PR + 案例记录；不上生产。
4. **做**：自 `origin/main` 分支 `feat/issue28-210-routing-preview-smoke-20261204`，新增冒烟脚本，开 PR #32。
5. **验证**：Mac 执行脚本连 210.5173；curl 前端 200。
6. **案例记录**：本文件 + `RUNS.md` + PR #32 描述内回执。

## 命令摘要

```text
python3 backend/scripts/smoke_zpp39a_routing_preview.py
curl -s http://172.17.15.210:5173/api/build-info
curl -s http://172.17.15.210:5173/api/build-info/deployment-readiness
```