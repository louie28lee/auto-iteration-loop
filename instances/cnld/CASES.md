# CNLD 进行中案例

整理轮：`runs/20261205-0034-dreaming-asset-boundary.md` · `runs/20261207-2343-consolidation-runs-playbook-wiki.md` · `runs/20261208-0730-consolidation-runs-playbook-wiki.md` · `runs/20261208-1505-consolidation-runs-playbook-wiki.md` · `runs/20261208-2225-consolidation-runs-playbook-wiki.md` · `runs/20261209-0456-consolidation-runs-playbook-wiki.md` · `runs/20261209-1120-consolidation-runs-playbook-wiki-20261209-r2.md` · `runs/20261209-1852-consolidation-runs-playbook-wiki-20261209-r3.md` · `runs/20261210-0225-consolidation-runs-playbook-wiki-20261210-r4.md` · `runs/20261210-0952-consolidation-runs-playbook-wiki-20261210-r5.md` · `runs/20261210-1719-consolidation-runs-playbook-wiki-20261210-r6.md` · `runs/20261215-2352-consolidation-runs-playbook-wiki-20261215-r7.md` · `runs/20261216-0730-consolidation-runs-playbook-wiki-20261216-r8.md` · `runs/20261216-1453-consolidation-runs-playbook-wiki-20261216-r9.md` · `runs/20261216-2230-consolidation-runs-playbook-wiki-20261216-r10.md` · `runs/20261217-0549-consolidation-runs-playbook-wiki-20261217-r11.md`。队列规则在仓根 `LOOP.md`。

## 业务案例 #28（ZPP39A 批量预览）

| 项 | 事实 |
|---|---|
| Issue | https://github.com/louie28lee/REPBOM/issues/28 |
| 速达腿最后一次 **210 通过** | 2026-12-17 04:49 · `runs/20261217-0449-issue28-consume-dry-run-gate-failure-write-result-null-210.md` · PR #202 · `8b2846ed` · 210 v2.0.17 |
| 速达腿 **开放 PR** | 无（#202 已合并 main）；下一递进见 issue #28 |
| 速达腿在验收槽上的行为 | 批量预览 + 同会话 SAP 消费闸干跑（`write_called=false`）：逐行 id、`0010`/`0020` 与全量绑定/序闸及预览 request/response 一致闸（见 `ACCEPTANCE.md`）；含失败路径 `consume_dry_run_gate_failure_*_coherence`（至 `write_result_null` 独立闸）；成功消费回显 `binding_header`；`sap_leg_blocked=true` 直至路由证据齐备 |
| 递进记录 | #123 干跑 `1140` · … · #201 write_called_false `0345` · #202 write_result_null `0449` |
| 更早的业务步 | PR #32 批量预览契约 · PR #30 行 id 与离线消费闸 |
| SAP 腿（真实联调） | **未开始**。仍缺获准 S4D/300→210 只读预览路由；速达腿已为核准路由预置 HTTP 契约，**不等于** SAP 联调可跑 |

### 卡在哪里（解除条件）

卡在 **外部路由证据**，不卡在再加一道交付门禁。

- 证据缺口：REPBOM `docs/receipts/20261202-zpp39a-sap-preview-id-contract.md` · `docs/receipts/20261204-zpp39a-sap-210-route-evidence.md`（各轮仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`）。
- 解除：获准只读连接标识入库 + 一次真实 BOM 同会话对齐（规则版本、逐行 id/工序、零 SAP 写）；仓库侧 `ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
- 未解除前：工作轮复述本卡点三件事实（证据 / 缺什么 / 本轮做不了哪一步）；禁止造案例或临时通道。

## 业务案例 #45（实例边界 / 多法人硬编码出站）

| 项 | 事实 |
|---|---|
| Issue | https://github.com/louie28lee/REPBOM/issues/45 |
| 最后一次 210 验收 | 2026-12-07 00:34 · `runs/20261207-0034-issue45-attendance-report-site-labels-210.md` · PR #92 · v1.12.71 |
| 起点 | 2026-12-05 04:10 · PR #48 · `runs/20261205-0410-issue45-instance-boundary-210.md` |
| 性质 | 每片改真实入口可读配置 + 210 边界冒烟，**业务案例轮** |
| 下一口 | issue #45 开放 PR / 评论登记的下一片（整理轮不代选） |

## 业务案例 #44（连接默认值去内网硬编码）

| 项 | 事实 |
|---|---|
| Issue | https://github.com/louie28lee/REPBOM/issues/44 |
| 最后一次 210 验收 | 2026-12-08 10:36 · `runs/20261208-1036-issue44-sap-rfc-connect-env-210.md` · PR #122 · 第二十九片 · v1.12.100 |
| 起点 | 2026-12-05 03:05 · PR #47 · `runs/20261205-0305-issue44-release-flow-host-210.md` |
| 余量 | 监控注释散点、`lidaelec.com` 活代码回退等；见各片 `runs/`「下一步」 |
| 性质 | connect-defaults 只读 API + 片级边界冒烟 + ZPP39A 回归 |

## 业务案例 #53（打印套表每日数量上限）

| 项 | 事实 |
|---|---|
| Issue | https://github.com/louie28lee/REPBOM/issues/53 |
| 210 验收 | 2026-12-05 10:02 · `runs/20261205-1002-issue53-invoice-daily-qty-210.md` · PR #54 |
| 冒烟 | `smoke_invoice_assistant_daily_qty.py`（见 `ACCEPTANCE.md`） |

## 交付工具线（不是上述案例的业务推进）

把已有冒烟挂进签收、或升版后再跑一遍同一冒烟，主题仍是交付工具。

| 时段 | 主题 | PR | 记录 |
|---|---|---|---|
| 01:25 | 制品身份与迁移预检 | #27 | `runs/20261204-0125-issue26-pkg-identity-210.md` |
| 12:55 / 13:10 | 交付就绪 API | #31 | `runs/20261204-1310-issue21-deployment-readiness-210.md` |
| 16:18–18:24 | 签收挂冒烟、PR 绑定、合并对齐 | #33 #34 | `runs/20261204-1618` · `1725` · `1824` |
| 19:27–23:42 | 迁移批准集合、只读 list/dry-run、就绪回执、生产门禁 | #35–#39 | `runs/20261204-1927` 至 `2342` |
| 12/05 00:48–02:00 | readiness/accept210 生产写入门禁固化 | #40 #46 | `runs/20261205-0048` · `0200` |

16:18 至 23:42 连续 8 轮没有改变 #28 的业务行为——`LOOP.md` 队列闸样本。

**12/08 07:30 整理轮之后 6 工作轮**：#44 第二十七至二十九片（PR #120–#122，`0828`–`1036`）后队列闸触发，连续三轮回到 **#28** 速达腿（PR #123–#125，`1140`–`1345`）。均属已登记业务案例，非 12/04 签收门禁线。

**12/08 15:05 整理轮之后 6 工作轮**：连续 **#28** 消费闸递进（PR #126–#131，`1553`–`2120`）；均属业务案例轮（改干跑/消费契约与 210 冒烟），非交付工具线。SAP 真实联调卡点未变。

**12/08 2225 整理轮之后 6 工作轮**：连续 **#28** 预览侧消费闸递进（PR #132–#135，`2325`–`0355`）；PR #133 在 `0030`（云端无 210 路由·fail）与 `0142`（Mac mini 续验·pass）双路径，符合 `PLAYBOOK.md` C3b；均属业务案例轮，非交付工具线。SAP 真实联调卡点未变。

**12/09 0456 整理轮之后 6 工作轮**：连续 **#28** 预览 description + 消费行与预览对齐（PR #136–#140，`0602`–`1019`）；均属业务案例轮，非交付工具线。SAP 真实联调卡点未变。

**12/09 1120 整理轮之后 6 工作轮**：连续 **#28** 消费行与预览对齐及 `row_alignment` 核心键冒烟（PR #141–#147，`1227`–`1748`）；均属业务案例轮，非交付工具线。SAP 真实联调卡点未变。

**12/09 1852 整理轮之后 6 工作轮**：连续 **#28** 预览/干跑可观测递进（PR #148–#153，`1956` → `0125`）：`preview_prefix_coherence`、`consume_write_eligible_coherence`、`preview_final_vornr_allowed_coherence`、`consume_row_status_suggest_coherence`、`consume_batch_status_ok_coherence`、`consume_dry_run_p_write_coherence`；均属业务案例轮，非交付工具线。SAP 真实联调卡点未变。

**12/10 0225 整理轮之后 6 工作轮**：连续 **#28** 干跑嵌套字段同源闸递进（PR #154–#159，`0328` → `0852`）：`consume_dry_run_write_result_coherence`、`consume_dry_run_flag_coherence`、`consume_dry_run_write_called_coherence`、`consume_dry_run_ok_coherence`、`consume_dry_run_blocked_coherence`、`consume_dry_run_sap_leg_coherence`；均属业务案例轮，非交付工具线。`RUNS.md` 曾先写指针后补 `0328`/`0432`/`0540`/`0645` 详情（整理轮 `0952` 落盘债）。SAP 真实联调卡点未变。

**12/10 0952 整理轮之后 6 工作轮**：连续 **#28** 干跑 SAP 卡点与速达联合/失败路径闸（PR #160–#166，无 #164；`1056` → `1620`）：`consume_dry_run_writable_coherence`、`consume_dry_run_sap_leg_suda_success_coherence`、`consume_dry_run_sap_leg_blocked_suda_gate_coherence`、`consume_dry_run_gate_failure_nested_coherence`、`consume_dry_run_gate_failure_status_message_coherence`、`consume_dry_run_gate_failure_dry_run_flag_coherence`；均属业务案例轮，非交付工具线。`RUNS.md` 曾缺 `1056`（滞留 `feat/consolidation-20261210-after-0225-6-work`）与 `1620`（滞留 `run/20261210-1410-*` 至整理轮 `1719` 落盘）；`1056` 偏差印证实例 `deploy.lock` 坑（D2 非零偏差）。SAP 真实联调卡点未变。

**12/10 1719 整理轮之后 6 工作轮**：连续 **#28** 失败路径干跑闸递进（PR #168–#175、#184，无 #169/#171/#173；`1830` → `2248`）：`consume_dry_run_gate_failure_write_eligible_coherence` 至 `consume_dry_run_gate_failure_writable_coherence`；均属业务案例轮，非交付工具线。`RUNS.md` 曾有 `1830` 指针无详情（整理轮 `2352` 补全）。SAP 真实联调卡点未变。

**12/16 0730 整理轮之后 6 工作轮**：连续 **#28** 失败路径干跑闸递进（PR #185–#190，`0833` → `1352`）：`consume_dry_run_gate_failure_blocked_coherence` 至 `consume_dry_run_gate_failure_status_coherence`；均属业务案例轮，非交付工具线。PR #185 在 r8 前已有同 SHA 六续验 fail（`0056`–`0628`），`0833` 路由可达后 pass（D2 写明前五轮卡点未发生），与 PR #133 `0030`/`0142` 双路径同型。SAP 真实联调卡点未变。

**12/16 1453 整理轮之后 6 工作轮**：连续 **#28** 失败路径干跑闸递进（PR #191–#196，`1558` → `2122`）：`consume_dry_run_gate_failure_message_coherence` 至 `consume_dry_run_gate_failure_blocked_true_coherence`；均属业务案例轮，非交付工具线。PR #191–#194 工作轮已验合并但 `runs/` 详情直至整理轮 `2230` 自签收回执补全（D3 落盘债）。SAP 真实联调卡点未变。

**12/16 2230 整理轮之后 6 工作轮**：连续 **#28** 失败路径干跑闸递进（PR #197–#202，`2328` → `0449`）：`consume_dry_run_gate_failure_ok_false_coherence` 至 `consume_dry_run_gate_failure_write_result_null_coherence`；均属业务案例轮，非交付工具线。六轮 `RUNS.md` 指针与 `runs/` 详情已在工作轮 PR #202 落盘；`ACCEPTANCE` 缺 `write_result_null` 直至整理轮 `0549`。SAP 真实联调卡点未变。

**12/15 2352 整理轮之后 6 工作轮**：同一开放 **#28** PR #185（`0056` → `0628`）**续验**：`consume_dry_run_gate_failure_blocked_coherence` 代码已开 PR，六轮均 **210 fail**（Mac-mini DKWAN `(Invalid)` / 无 `172.17` 路由 / Ruijie 不承载槽路由）；属业务案例轮与 C3b 节点续验，**不是**交付工具线，**不是**六轮新合并。SAP 真实联调卡点未变。
