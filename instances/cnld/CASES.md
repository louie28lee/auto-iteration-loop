# CNLD 进行中案例

整理轮：`runs/20261205-0034-dreaming-asset-boundary.md` · `runs/20261207-2343-consolidation-runs-playbook-wiki.md` · `runs/20261208-0730-consolidation-runs-playbook-wiki.md`。队列规则在仓根 `LOOP.md`。

## 业务案例 #28（ZPP39A 批量预览）

| 项 | 事实 |
|---|---|
| Issue | https://github.com/louie28lee/REPBOM/issues/28 |
| 速达腿最后一次业务推进 | 2026-12-04 15:07 · `runs/20261204-1507-issue28-pr32-merge-210-smoke.md` · PR #32 已合并 `908f2391` |
| 速达腿在验收槽上的行为 | 批量预览冒烟通过：逐行 id、`0010`/`0020`、规则版本 1.0.1。命令见 `ACCEPTANCE.md` |
| 更早的业务步 | PR #30 行 id 回传与离线消费闸，210 v1.12.17。`runs/20261204-1154-issue28-pr30-210.md` |
| SAP 腿 | **未开始**。缺少获准的 S4D/300→210 只读预览路由，禁止建临时通道、禁止造案例 |

### 卡在哪里（解除条件）

卡在 **外部路由证据**，不卡在再加一道交付门禁。

- 各轮引用的证据缺口：REPBOM `docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`（`runs/20261204-1310-issue21-deployment-readiness-210.md` 记「仍无获准路由」）；16:18 轮另写 `docs/receipts/20261204-zpp39a-sap-210-route-evidence.md`（`runs/20261204-1618-issue26-accept210-zpp39a-210.md`）。
- 解除：仓库里能核对到获准的 S4D/300→210 **只读**预览路由之后，用真实 BOM 对齐同一次预览的规则版本与逐行结果。
- 未解除前：工作轮应复述本卡点；可并行推进其他已登记业务 issue（#44/#45/#53），但不得用纯交付工具线占满队列。

## 业务案例 #45（实例边界 / 多法人硬编码出站）

| 项 | 事实 |
|---|---|
| Issue | https://github.com/louie28lee/REPBOM/issues/45 |
| 最后一次 210 验收 | 2026-12-07 00:34 · `runs/20261207-0034-issue45-attendance-report-site-labels-210.md` · PR #92 · v1.12.71 |
| 起点 | 2026-12-05 04:10 · PR #48 instance-boundary 首片 · `runs/20261205-0410-issue45-instance-boundary-210.md` |
| 性质 | 每片改真实入口可读配置 + 210 边界冒烟（埃安/MCP/考勤/ZPP39A 回归等），**业务案例轮**，非 12/04 签收门禁线 |
| 下一口 | issue #45 开放 PR / 评论登记的下一片（整理轮不代选） |

## 业务案例 #44（连接默认值去内网硬编码）

| 项 | 事实 |
|---|---|
| Issue | https://github.com/louie28lee/REPBOM/issues/44 |
| 最后一次 210 验收 | 2026-12-08 06:23 · `runs/20261208-0623-issue44-sudacore-bridge-connect-env-210.md` · PR #119 · 第二十六片 · v1.12.97 |
| 起点 | 2026-12-05 03:05 发布流主机 · PR #47 · `runs/20261205-0305-issue44-release-flow-host-210.md` |
| 余量（2026-12-08 记录） | `install-node-canonical-hosts.sh` 片段、`lidaelec.com` 活代码回退等；见 `runs/20261208-0623`「下一步」 |
| 性质 | connect-defaults 只读 API + 片级边界冒烟 + ZPP39A 回归，业务配置案例 |

## 业务案例 #53（打印套表每日数量上限）

| 项 | 事实 |
|---|---|
| Issue | https://github.com/louie28lee/REPBOM/issues/53 |
| 210 验收 | 2026-12-05 10:02 · `runs/20261205-1002-issue53-invoice-daily-qty-210.md` · PR #54 · v1.12.35 |
| 冒烟 | `smoke_invoice_assistant_daily_qty.py`（见 `ACCEPTANCE.md`） |
| 状态 | 本片已验并合并；若 issue 仍开放则按 issue 登记续做，否则仅回归 |

## 交付工具线（不是上述案例的业务推进）

把已有冒烟挂进签收、或升版后再跑一遍同一冒烟，主题仍是交付工具。

| 时段 | 主题 | PR | 记录 |
|---|---|---|---|
| 01:25 | 制品身份与迁移预检 | #27 | `runs/20261204-0125-issue26-pkg-identity-210.md` |
| 12:55 / 13:10 | 交付就绪 API | #31 | `runs/20261204-1310-issue21-deployment-readiness-210.md` |
| 16:18–18:24 | 签收挂冒烟、PR 绑定、合并对齐 | #33 #34 | `runs/20261204-1618` · `1725` · `1824` |
| 19:27–23:42 | 迁移批准集合、只读 list/dry-run、就绪写入回执、生产拒绝写入、生产拒绝灌种子 | #35–#39 | `runs/20261204-1927` 至 `2342` |
| 12/05 00:48–02:00 | readiness/accept210 生产写入门禁固化 | #40 #46 | `runs/20261205-0048` · `0200` |

16:18 至 23:42 连续 8 轮没有改变 #28 的业务行为。这 8 轮是 `LOOP.md` 队列闸的触发样本。

**12/05 08:20 整理轮合入后**：工作轮以 #45/#44/#53 业务片为主，不触发「连续 3 轮纯交付工具」闸。**12/07 23:43 至 12/08 06:23**：满 6 轮均为 #44 第二十至二十六片（PR #114–#119），属已登记业务案例，非交付工具线。