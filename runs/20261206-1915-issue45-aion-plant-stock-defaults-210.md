# 运行 · 2026-12-06 19:15 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第三十六片：埃安预示 `plant-stock-defaults` 只读 API 与 `ui-defaults`/`plant-stock` 缺省同源；前端无缓存 WMS32 栏位名读 `ui-defaults`（PR [#88](https://github.com/louie28lee/REPBOM/pull/88)） |
| 意义 | 第三十五片已对齐广州文件名片段；厂内库存查询缺省 plant 须在 210 可核对与 `instance-boundary.default_werks` 一致，避免注释/前端仍暗示硬编码 `1000` |
| PR | https://github.com/louie28lee/REPBOM/pull/88（OPEN，待验收后合并） |
| 210.5173 | **fail**（本执行环境不可达内网 `172.17.15.210`） |
| 证据 | 制品 v1.12.67 · `source_sha=319322e9bf…`（全量 `319322e9`）· `artifact_id=1dd4969b6421eaf6f6e71f2939f533f5` · `repbom-1.12.67-20261206-191141-319322e9.tgz`；`deploy1`/`curl` 均 `Operation timed out`（SSH 55122 与 HTTP 5173） |
| 新坑 | 无（网络不可达属执行节点现态，非包缺陷） |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由（`instances/cnld/CASES.md`）；下一执行器在内网可达 `suda210` 的节点上续跑：deploy1 → 埃安冒烟 + ZPP39A → accept210 --accept-pr 88 → merge |

## 预测 vs 实际

- **预测**：v1.12.67 打包 → `deploy1` → 扩展埃安冒烟（含 `plant-stock-defaults`）+ ZPP39A 回归 → `accept210 --accept-pr 88` → merge；最可能卡 apitest 登录或版本门；存量 `internal-deploy-210.js`。
- **实际**：代码与制品在本机完成；`node scripts/internal-deploy-210.js deploy1` SSH 超时；`curl http://172.17.15.210:5173/api/build-info` 超时；未签发回执、未合并。**偏差**：执行器落在无 `suda210` 路由的本机（非 `instances/cnld/NODES.md` 规定的 Mac mini 工人），预测未把「网络路径」列为卡点。

## 循环步回放

1. **选题**：#45 连续业务轮（非交付工具）；接续第三十五片「厂内库存缺省 plant」散点。
2. **看现状**：`ui-defaults` 已有 `wms32_plant`，无独立 `plant-stock-defaults`；前端 WMS32 栏位名默认写死「厂内库存」。
3. **定判据**：210 埃安冒烟校验 `plant-stock-defaults` 与 `default_werks` + ZPP39A 回归 + accept210 PR 88 + merge。
4. **做**：分支 `feat/issue45-aion-plant-stock-defaults-20261206`；API + 前端 + 冒烟 + 单测 + 盘点一行；升版 1.12.67。
5. **验证**：打包成功；部署与业务冒烟**未执行**（网络）。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
# 待内网可达节点续跑
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.67-20261206-191141-319322e9.tgz
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_aion_forecast_extra_column_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 88 --zpp39a-merge-smoke
gh pr merge 88 --merge
```