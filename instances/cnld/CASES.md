# CNLD 进行中案例

整理轮：`runs/20261205-0034-dreaming-asset-boundary.md`。队列规则在仓根 `LOOP.md`。

## 业务案例 #28（ZPP39A 批量预览）

| 项 | 事实 |
|---|---|
| Issue | https://github.com/louie28lee/REPBOM/issues/28 |
| 速达腿最后一次业务推进 | 2026-12-08 13:45 · `runs/20261208-1345-issue28-binding-alignment-210.md` · PR #125 · `b4e1c0c3` |
| 速达腿在验收槽上的行为 | 批量预览 + 消费闸干跑：逐行 id、`0010`/`0020`、`row_alignment` 与 `binding_alignment`（idnrk/werks）。命令见 `ACCEPTANCE.md` |
| 更早的业务步 | PR #30 行 id 回传与离线消费闸，210 v1.12.17。`runs/20261204-1154-issue28-pr30-210.md` |
| SAP 腿 | **未开始**。自 11:34 起每一轮都写：缺少获准的 S4D/300→210 只读预览路由，禁止建临时通道、禁止造案例 |

### 卡在哪里（解除条件）

卡在 **外部路由证据**，不卡在再加一道交付门禁。

- 各轮引用的证据缺口：REPBOM `docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`（`runs/20261204-1310-issue21-deployment-readiness-210.md` 记「仍无获准路由」）；16:18 轮另写 `docs/receipts/20261204-zpp39a-sap-210-route-evidence.md`（`runs/20261204-1618-issue26-accept210-zpp39a-210.md`）。
- 解除：仓库里能核对到获准的 S4D/300→210 **只读**预览路由之后，用真实 BOM 对齐同一次预览的规则版本与逐行结果。
- 未解除前：工作轮应复述本卡点；可并行推进已登记 #44/#45 等业务片，不得用纯交付工具线占满队列。

## 业务案例 #44（连接默认值去内网硬编码）

| 项 | 事实 |
|---|---|
| Issue | https://github.com/louie28lee/REPBOM/issues/44 |
| 最后一次 210 验收 | 2026-12-08 04:10 · `runs/20261208-0410-issue44-monitoring-compose-connect-env-210.md` · PR #117 · 第二十四片 |
| 余量 | `node-canonical-hosts.snippet` 示例 IP、`suda_md04` `les3` 默认、监控 `prometheus.yml` 注释散点等 |

## 交付工具线（不是 #28 的业务推进）

把已有冒烟挂进签收、或升版后再跑一遍同一冒烟，主题仍是交付工具。

| 时段 | 主题 | PR | 记录 |
|---|---|---|---|
| 01:25 | 制品身份与迁移预检 | #27 | `runs/20261204-0125-issue26-pkg-identity-210.md` |
| 12:55 / 13:10 | 交付就绪 API | #31 | `runs/20261204-1310-issue21-deployment-readiness-210.md` |
| 16:18–18:24 | 签收挂冒烟、PR 绑定、合并对齐 | #33 #34 | `runs/20261204-1618` · `1725` · `1824` |
| 19:27–23:42 | 迁移批准集合、只读 list/dry-run、就绪写入回执、生产拒绝写入、生产拒绝灌种子 | #35–#39 | `runs/20261204-1927` 至 `2342` |

16:18 至 23:42 连续 8 轮没有改变 #28 的业务行为。这 8 轮是 `LOOP.md` 队列闸的触发样本。
