# 共用 Wiki 首页（过渡形态）

维护：整理轮 · 范围与验收见 [issue #2](https://github.com/louie28lee/auto-iteration-loop/issues/2)。撤销条件：跨 Agent 秒级依赖快照建成且在真实任务中被读用（主轴 v2.13 §0.6）。

不内嵌 CNLD 凭据与业务数据（资产界线 v1.9.3）。出处纪律：每条可核对；过期标「撤销：理由 + 证据」。

---

## 1. 关键依赖（冷启动须知）

| 依赖 | 当前成立事实 | 出处 |
|---|---|---|
| 循环方法仓 | `louie28lee/auto-iteration-loop`：`LOOP.md` / `PLAYBOOK.md` / `PITFALLS.md` | 仓根 README |
| 业务代码仓（CNLD 绑定） | `louie28lee/REPBOM`；Mac 工作区 env `REPBOM_REPO` | `instances/cnld/README.md` |
| 现行部署实例 | `instances/cnld/`（节点、验收槽、案例卡点） | 主轴 v1.9.3 · `runs/20261205-0034-dreaming-asset-boundary.md` |
| 工作轮执行器节点 | **Mac mini**（`shuda-macmini`）；LaunchAgent 3600s；**IT01 禁止**自动 Loop | `instances/cnld/NODES.md` · `runs/20261204-1410-node-before-design-mac-executor.md` |
| 整理轮执行面 | **云端 Grok Build**（无内网 210）；只做本仓文档/对照，不冒充 210 已验 | `instances/cnld/NODES.md` §1 · `LOOP.md` 整理轮 |
| 验收槽（循环终点，非生产） | `http://172.17.15.210:5173`；字段名 `acceptance_210_5173` | `instances/cnld/ACCEPTANCE.md` |
| 部署与签收脚本 | REPBOM `scripts/internal-deploy-210.js`（`deploy1` / `accept210`） | `instances/cnld/ACCEPTANCE.md` · PR #34 |
| 制品身份 | 运行只认包 manifest `source_sha`；签收 `artifact_id` 须与槽上 `artifact-manifest.json` 一致 | `PLAYBOOK.md` C1/C4 · `runs/20261208-0623` |
| 210 槽连接 env | 去内网硬编码后，片级 env 须在 `prod.env` / `instances/cnld/suda210-address-env.defaults` 显式配置 | `instances/cnld/PITFALLS.md` · `runs/20261208-0623` |
| Cursor 执行密钥 | 存量 `CURSOR_API_KEY` 落盘 Mac mini `~/.config/cursor/cli.env`；**不新建、不入库** | `instances/cnld/NODES.md` §2 |
| GitHub 一致性 | PR 合并状态 + 验收槽 `build-info` 回读；Draft ≠ 已部署 | `PITFALLS.md` · `runs/20261204-1405-issue28-210-routing-preview-smoke.md` |
| 队列闸 | 连续 3 轮纯交付工具后须回到开放业务案例，或写明 #28 式外部证据卡点三件事 | `LOOP.md` · `instances/cnld/CASES.md` |
| 整理轮节奏 | 距上一轮选题以「整理轮」开头的记录满 **6** 个工作轮插一轮（主理人 2026-12-07，N=6） | `LOOP.md` 整理轮 · 主轴 v2.13 §4 |

---

## 2. 进化阶梯（主轴 §6 / §8 位置摘要）

> Vault 全文不在本仓；无直接证据处写「无证据」，不写「未做」。

| 阶 / 能力 | 位置判断 | 证据 |
|---|---|---|
| 自动迭代循环跑通 | **已建立**：选题→验证→`runs/` 回写；Mac mini 小时触发 | `RUNS.md` 2026-12-04 起连续记录 · `runs/20261204-1155-activate-stock-enable-loop.md` |
| 验收槽全自动（含合并） | **CNLD 常态**：业务片 + `accept210 --accept-pr` + `gh pr merge`；整理轮 **n/a** | `instances/cnld/ACCEPTANCE.md` · #45/#44 工作轮样本 `runs/20261207-2055` |
| 生产写入门禁可核对 | **只读暴露 + 签收固化**；上生产仍人授权 | PR #40/#46 · `runs/20261205-0048` · `runs/20261205-0200` |
| 共用 Wiki / 跨 Agent 冷启动 | **过渡形态**：本文件 + issue #2；尚未有秒级依赖服务 | issue #2 主理人决定 2026-12-07 |
| 业务由 Agent 闭环（终态 §5） | **部分**：#45 实例边界、#44 至第二十九片（PR #122）；#28 速达腿干跑/预览一致闸已验至 PR #202（`consume_dry_run_gate_failure_write_result_null_coherence`，210 v2.0.17 `8b2846ed`）；SAP 真实联调仍卡外部路由 | `instances/cnld/CASES.md` · `runs/20261217-0449` |
| 主轴 §8 更高阶（未列细项） | **无证据**（本仓未引用 Vault 逐步验收表） | — |

---

## 3. 本轮整理摘要（2026-12-07）

对照上一轮整理轮 `runs/20261205-0034`（08:20 合入）之后约 **59** 条工作轮记录（`20261205-0750` → `20261207-2055`）：

- **选题类**：以 #45 实例边界、#44 连接 env 片、#53 打印套表为主；每片含 210 业务/边界冒烟，**不属于** 12/04 连续签收门禁式交付工具线。
- **#28**：SAP 腿仍卡获准 S4D/300→210 只读预览路由；各轮队列段已复述，无需重复造通道。
- **重复记录**：PR #88 有 `1915`（fail·无路由）与 `2021`（pass·Mac mini 续跑）一对，保留双路径作证据。
- **新通用坑**：同轮多次 deploy/打包后 `accept210` 须用与槽 manifest 一致的 `artifact_id`（已入 `PITFALLS.md` / `PLAYBOOK.md` C4）。

详情：`runs/20261207-2343-consolidation-runs-playbook-wiki.md`。

---

## 4. 本轮整理摘要（2026-12-08）

距 `runs/20261207-2343` 满 **6** 工作轮（#44 PR #114–#119，`0055` → `0623`）：

- **合入基线**：原未合并 [PR #4](https://github.com/louie28lee/auto-iteration-loop/pull/4)（12/07 整理）与本仓 main 冲突已解；`docs/WIKI-HOME.md`、通用/实例坑与 `CASES #45/#44/#53` 一并落地。
- **#44**：第二十至二十六片均在 210 验 connect-defaults + ZPP39A 回归；余量见 `runs/20261208-0623`。
- **#28**：仍卡 SAP 只读预览路由证据；六轮队列段均已复述卡点。
- **RUNS 对齐**：补全 `0308`/`0200`/`0055` 详情文件指针；`2202` 与 `2343` 时间序保留。
- **PLAYBOOK/PITFALLS**：C4 与 `artifact_id` 坑补 `0623` 重打签收 tgz；实例坑补槽上 env 配置。

详情：`runs/20261208-0730-consolidation-runs-playbook-wiki.md`。

---

## 5. 本轮整理摘要（2026-12-08 下午）

距 `runs/20261208-0730` 满 **6** 工作轮（#44 PR #120–#122 + #28 PR #123–#125，`0828` → `1345`）：

- **队列闸**：整理后连续三轮 #44 属已登记业务；满三后轮次回到 **#28** 并写明 SAP 腿卡点三件事（`1140` 记录），符合 `LOOP.md`。
- **#28**：速达腿验收扩展为消费闸干跑 + `row_alignment` + `binding_alignment`；`sap_leg_blocked=true` 直到路由证据入库。`ACCEPTANCE.md` / `CASES.md` 已与 PR #125 对齐。
- **#44**：第二十七至二十九片 runs 详情补入库；余量仍见各片「下一步」。
- **落盘债**：合入原 PR #4/#5 未合并内容（`docs/WIKI-HOME.md`、`0730`/`2343` 整理记录、通用 `artifact_id` 坑等）。
- **PLAYBOOK/PITFALLS**：C2 补 deploy 前 `SUDA_ACCEPT_HOST`；实例坑补 `DEPLOY_NODE_HOST_REQUIRED`。

详情：`runs/20261208-1505-consolidation-runs-playbook-wiki.md`。

---

## 6. 本轮整理摘要（2026-12-08 晚间）

距 `runs/20261208-1505` 满 **6** 工作轮（#28 PR #126–#131，`1553` → `2120`）：

- **选题类**：连续六轮均为 **#28** 业务案例（SAP 消费闸契约递进 + 210 ZPP39A 冒烟）；**不是** 12/04 签收门禁式交付工具线。
- **#28**：速达腿冒烟闸扩展至 `binding_keys_coherence`（PR #131）；SAP **真实联调** 仍卡外部路由证据三件事实，各工作轮均已复述。解除条件不变。
- **PLAYBOOK/PITFALLS**：核对 6 条 `runs/` 与现行条目 **无撤销**；C4 补 `deploy1` 自定义 tgz 仍重打包（`1553`）；实例坑补预包 vs deploy 产出 `artifact_id`。
- **实例**：`ACCEPTANCE.md` / `CASES.md` 与 PR #131 冒烟通过条件对齐。

详情：`runs/20261208-2225-consolidation-runs-playbook-wiki.md`。

---

## 7. 本轮整理摘要（2026-12-09）

距 `runs/20261208-2225` 满 **6** 工作轮（#28 PR #132–#135，`2325` → `0355`；含 PR #133 的 `0030` fail + `0142` pass）：

- **选题类**：连续六轮均为 **#28** 业务案例（预览侧消费闸契约 + 210 ZPP39A 冒烟）；**不是** 交付工具线。
- **#28**：速达腿冒烟闸扩展至 `preview_material_coherence`（PR #135）；SAP **真实联调** 仍卡外部路由证据三件事实。解除条件不变。
- **RUNS 落盘**：`RUNS.md` 曾指针 `2325`/`0030` 但缺详情文件；本轮补全并与 `0142`/`0249`/`0355` 对齐（勿再开近义时间戳，见 `PLAYBOOK.md` D3）。
- **PLAYBOOK/PITFALLS**：核对 6 条工作轮与现行条目 **无撤销**；`0030` 偏差印证 C3b/D2（云端不可达 ≠ 包坏）。
- **实例**：`ACCEPTANCE.md` / `CASES.md` 与 PR #135 冒烟通过条件对齐。

详情：`runs/20261209-0456-consolidation-runs-playbook-wiki.md`。

---

## 8. 本轮整理摘要（2026-12-09 午间）

距 `runs/20261209-0456` 满 **6** 工作轮（#28 PR #136–#140，`0602` → `1019`）：

- **选题类**：连续六轮均为 **#28** 业务案例（`preview_description_coherence` + 消费行 `row_alignment` 四项与预览对齐）；**不是** 交付工具线。
- **#28**：速达腿冒烟闸扩展至 `matched_level2_ids_match`（PR #140）；SAP **真实联调** 仍卡外部路由证据三件事实。解除条件不变。
- **落盘债**：并入未合 PR #9（`0456` 整理、`2325`–`0355`/`0707`/`0812` 详情）；撤销 `RUNS.md` 无详情指针 `0455`/`0243`/`0350`/`0139`，统一为 `0456`/`0249`/`0355`/`0142`。
- **PLAYBOOK/PITFALLS**：核对 6 条工作轮与现行条目 **无撤销**；D3 已含 PR #133 续验与指针须有详情（`0456`）。
- **实例**：`ACCEPTANCE.md` / `CASES.md` 与 PR #140 冒烟通过条件对齐。

详情：`runs/20261209-1120-consolidation-runs-playbook-wiki-20261209-r2.md`。

---

## 9. 本轮整理摘要（2026-12-09 晚间）

距 `runs/20261209-1120` 满 **6** 工作轮（#28 PR #141–#147，`1227` → `1748`）：

- **选题类**：连续六轮均为 **#28** 业务案例（消费行预览字段对齐 + `row_alignment` 核心匹配键显式冒烟）；**不是** 交付工具线。
- **#28**：速达腿验收可单独观测 `id_echo` / `material_match` / `description_match` / `final_vornr_match` / `rules_version_match`（PR #147）；SAP **真实联调** 仍卡外部路由证据三件事实。解除条件不变。
- **落盘债**：并入原未合 [PR #10](https://github.com/louie28lee/auto-iteration-loop/pull/10)（`0456`/`1120` 整理、`2325`–`1435` 详情与 `PLAYBOOK.md` D3）；`RUNS.md` 指针与 `runs/` 详情对齐。
- **PLAYBOOK/PITFALLS**：核对 6 条工作轮与现行条目 **无撤销**；D3「指针须有详情」已覆盖 PR #10 期间缺文件。
- **实例**：`ACCEPTANCE.md` / `CASES.md` 与 PR #147 冒烟通过条件对齐。

详情：`runs/20261209-1852-consolidation-runs-playbook-wiki-20261209-r3.md`。

---

## 10. 本轮整理摘要（2026-12-10）

距 `runs/20261209-1852` 满 **6** 工作轮（#28 PR #148–#153，`1956` → `0125`）：

- **选题类**：连续六轮均为 **#28** 业务案例（预览 prefix、写资格与核准工序、批/行干跑可观测闸）；**不是** 交付工具线。
- **#28**：速达腿冒烟闸扩展至 `consume_dry_run_p_write_coherence`（PR #153，210 v1.12.129）；SAP **真实联调** 仍卡外部路由证据三件事实。解除条件不变。
- **RUNS 落盘**：`1956`–`0125` 六条详情已由工作轮 PR #12/#13 并入 main；`CASES` 队列段由零散「第 N 工作轮」收束为六轮摘要。
- **PLAYBOOK/PITFALLS**：核对 6 条 `runs/` 与现行条目 **无撤销**；六轮均有「预测」节，偏差均写「无」。
- **实例**：`ACCEPTANCE.md` 已与 PR #153 对齐（工作轮落盘）；`CASES.md` 递进与队列段本轮补全。

详情：`runs/20261210-0225-consolidation-runs-playbook-wiki-20261210-r4.md`。

---

## 11. 本轮整理摘要（2026-12-10 上午）

距 `runs/20261210-0225` 满 **6** 工作轮（#28 PR #154–#159，`0328` → `0852`）：

- **选题类**：连续六轮均为 **#28** 业务案例（干跑 `consume` 嵌套字段与 `sap_leg` / instance-boundary 同源闸）；**不是** 交付工具线。
- **#28**：速达腿冒烟闸扩展至 `consume_dry_run_sap_leg_coherence`（PR #159，210 v1.12.135）；SAP **真实联调** 仍卡外部路由证据三件事实。解除条件不变。
- **RUNS 落盘债**：Mac mini 工作轮已写 `RUNS.md` 指针（`29c492a`/`98bf081`），但 `0328`/`0432`/`0540`/`0645` 详情曾滞留在未合分支；本轮从 `166dd2d`–`b047455` 补全，与 D3「指针须有详情」对齐。
- **PLAYBOOK/PITFALLS**：核对 6 条工作轮与现行条目 **无撤销**；六轮均有「预测」节，偏差均写「无」。
- **实例**：`ACCEPTANCE.md` / `CASES.md` 已与 PR #159 对齐；`CASES` 补 `0225` 后六轮队列段。

详情：`runs/20261210-0952-consolidation-runs-playbook-wiki-20261210-r5.md`。

---

## 12. 本轮整理摘要（2026-12-10 晚间）

距 `runs/20261210-0952` 满 **6** 工作轮（#28 PR #160–#166，`1056` → `1620`；GitHub 无 #164）：

- **选题类**：连续六轮均为 **#28** 业务案例（干跑 writable/SAP 卡点联合不变量 + 闸失败路径嵌套/status/dry_run 同源闸）；**不是** 交付工具线。
- **#28**：速达腿冒烟闸扩展至 `consume_dry_run_gate_failure_dry_run_flag_coherence`（PR #166，210 v1.12.141）；SAP **真实联调** 仍卡外部路由证据三件事实。解除条件不变。
- **RUNS 落盘债**：`1056`（PR #160）曾仅在 `feat/consolidation-20261210-after-0225-6-work`；`1620`（PR #166）曾仅在 `run/20261210-1410-*` 至 main 合入四中间轮；本轮补全并与 D3 对齐。`1056` 有 **deploy.lock** 绕过偏差（D2 非「无」）。
- **PLAYBOOK/PITFALLS**：核对 6 条工作轮与现行条目 **无撤销**；实例 `deploy.lock` 坑补 `1056` 出处；D3 补 #160/#166 落盘债样本。
- **实例**：`ACCEPTANCE.md` / `CASES.md` 与 PR #166 冒烟通过条件对齐。

详情：`runs/20261210-1719-consolidation-runs-playbook-wiki-20261210-r6.md`。

---

## 13. 本轮整理摘要（2026-12-15）

距 `runs/20261210-1719` 满 **6** 工作轮（#28 PR #168–#175、#184，`1830` → `2248`；GitHub 无 #169/#171/#173）：

- **选题类**：连续六轮均为 **#28** 业务案例（干跑闸失败路径 write_eligible / SAP 腿不变量 / binding_header 缺席 / write_called / p_write / writable 显式闸）；**不是** 交付工具线。
- **#28**：速达腿冒烟闸扩展至 `consume_dry_run_gate_failure_writable_coherence`（PR #184，210 v2.0.5）；SAP **真实联调** 仍卡外部路由证据三件事实。解除条件不变。
- **RUNS 落盘债**：`1830`（PR #168）仅有 `RUNS.md` 指针、无 `runs/` 详情直至整理轮自签收回执补全；r7 曾开 PR #21 滞留，与 r8 同 PR #22 合入。
- **PLAYBOOK/PITFALLS**：核对 6 条工作轮与现行条目 **无撤销**；D3 补 `1830` 指针无详情样本。
- **实例**：`ACCEPTANCE.md` / `CASES.md` 与 PR #184 冒烟通过条件已对齐（main）。

详情：`runs/20261215-2352-consolidation-runs-playbook-wiki-20261215-r7.md`。

---

## 14. 本轮整理摘要（2026-12-16）

距 `runs/20261215-2352` 满 **6** 工作轮（#28 PR #185 续验，`0056` → `0628`；同一 `d7463f08`）：

- **选题类**：六轮均为 **#28** 业务案例 **续验**（blocked 失败路径显式闸）；因 Mac-mini **DKWAN Invalid / 无 172.17 路由** 未部署，**不是**交付工具线，**不是**六轮新契约合并。
- **#28**：槽上最后一验仍为 PR #184；PR #185 开放，pass 后 `ACCEPTANCE` 须补 `consume_dry_run_gate_failure_blocked_coherence`。SAP **真实联调** 卡点不变。
- **节点**：实例 `PITFALLS.md` 固化 DKWAN/Ruijie/iCloud ovpn 与 `auth.txt` 要求；与 `PLAYBOOK.md` C3b 一致。
- **PLAYBOOK/PITFALLS**：仓根表 **无撤销**；D3 补 PR #185 六续验与整理轮编号 `2352` 样本。
- **实例**：`CASES.md` 队列段收束 2352 后六续验摘要。

详情：`runs/20261216-0730-consolidation-runs-playbook-wiki-20261216-r8.md`。

---

## 15. 本轮整理摘要（2026-12-16 下午）

距 `runs/20261216-0730` 满 **6** 工作轮（#28 PR #185–#190，`0833` → `1352`）：

- **选题类**：连续六轮均为 **#28** 业务案例（干跑闸失败路径 blocked / write_result / ok / top_ok / rows / status 显式闸）；**不是** 交付工具线。
- **#28**：槽上 smoke 闸扩展至 `consume_dry_run_gate_failure_status_coherence`（PR #190，210 v2.0.10）；`ACCEPTANCE.md` 已在工作轮对齐。SAP **真实联调** 仍卡外部路由证据三件事实。解除条件不变。
- **节点**：PR #185 在 r8 已文档化的六续验 fail 后，`0833` 无 VPN 亦可 curl 210 并完成 deploy/冒烟（偏差非「无」）；与 C3b、实例 VPN 坑一致。
- **PLAYBOOK/PITFALLS**：仓根表 **无撤销**；D3 补 PR #185 fail 续验与 `0833` pass 同 SHA 样本。
- **落盘 hygiene**：`runs/20261216-1352` 选题曾误写整理轮 `0729`，改为 `0730`。

详情：`runs/20261216-1453-consolidation-runs-playbook-wiki-20261216-r9.md`。

---

## 16. 本轮整理摘要（2026-12-16 晚间）

距 `runs/20261216-1453` 满 **6** 工作轮（#28 PR #191–#196，`1558` → `2122`）：

- **选题类**：连续六轮均为 **#28** 业务案例（干跑闸失败路径 message / status 非空与非 ok / rows 空 / blocked true 独立显式闸）；**不是** 交付工具线。
- **#28**：槽上 smoke 闸扩展至 `consume_dry_run_gate_failure_blocked_true_coherence`（PR #196，210 v2.0.16 `bca786c5`）；`ACCEPTANCE.md` 本轮补 blocked_true 闸（`195`/`196` 工作轮已扩冒烟列表）。SAP **真实联调** 仍卡外部路由证据三件事实。解除条件不变。
- **RUNS 落盘债**：PR #191–#194 合并与签收回执已在 REPBOM `deployment/receipts`，本仓缺 `runs/` 详情与 `RUNS.md` 指针；本轮补四文件并与 `2017`/`2122` 对齐（D3）。
- **PLAYBOOK/PITFALLS**：仓根表 **无撤销**；D3 补 #191–#194 仅签收无详情样本。
- **实例**：`CASES.md` 队列段与最后一次 210 pass 对齐 PR #196。

详情：`runs/20261216-2230-consolidation-runs-playbook-wiki-20261216-r10.md`。

---

## 17. 本轮整理摘要（2026-12-17）

距 `runs/20261216-2230` 满 **6** 工作轮（#28 PR #197–#202，`2328` → `0449`）：

- **选题类**：连续六轮均为 **#28** 业务案例（干跑闸失败路径 ok/top_ok/writable/p_write/write_called 的 false 独立闸 + `write_result_null`）；**不是** 交付工具线。
- **#28**：槽上 smoke 闸扩展至 `consume_dry_run_gate_failure_write_result_null_coherence`（PR #202，210 v2.0.17 `8b2846ed`）；`ACCEPTANCE.md` 本轮补登记。SAP **真实联调** 仍卡外部路由证据三件事实。解除条件不变。
- **PLAYBOOK/PITFALLS**：核对 6 条 `runs/` 与仓根表 **无撤销**；六轮均有「预测」节，偏差均写「无」；`RUNS.md` 与工作轮详情已对齐，无新增 D3 落盘债。
- **实例**：`CASES.md` 最后一次 pass 与 2230 后六轮队列段对齐 PR #202。

详情：`runs/20261217-0549-consolidation-runs-playbook-wiki-20261217-r11.md`。