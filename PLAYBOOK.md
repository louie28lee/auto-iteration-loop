# 做法清单 · PLAYBOOK

最小可执行路径。改流程先改本文件，再跑下一轮。

具体系统、节点、案例命令不写在这里，写在 `instances/<实例>/`。现行实例：`instances/cnld/`。界线：主轴 v1.9.3。整理轮：`runs/20261205-0034-dreaming-asset-boundary.md` · `runs/20261207-2343-consolidation-runs-playbook-wiki.md` · `runs/20261208-2225-consolidation-runs-playbook-wiki.md` · `runs/20261209-0456-consolidation-runs-playbook-wiki.md` · `runs/20261209-1120-consolidation-runs-playbook-wiki-20261209-r2.md` · `runs/20261209-1852-consolidation-runs-playbook-wiki-20261209-r3.md` · `runs/20261210-0225-consolidation-runs-playbook-wiki-20261210-r4.md` · `runs/20261210-0952-consolidation-runs-playbook-wiki-20261210-r5.md` · `runs/20261210-1719-consolidation-runs-playbook-wiki-20261210-r6.md` · `runs/20261215-2352-consolidation-runs-playbook-wiki-20261215-r7.md` · `runs/20261216-0730-consolidation-runs-playbook-wiki-20261216-r8.md` · `runs/20261216-1453-consolidation-runs-playbook-wiki-20261216-r9.md` · `runs/20261216-2230-consolidation-runs-playbook-wiki-20261216-r10.md` · `runs/20261217-0549-consolidation-runs-playbook-wiki-20261217-r11.md`。共用 Wiki：`docs/WIKI-HOME.md`（[issue #2](https://github.com/louie28lee/auto-iteration-loop/issues/2)）。

## A. 本仓（自动迭代循环）

| 步 | 动作 | 命令 / 入口 |
|---|---|---|
| A0 | 读存量方法，再读当前实例节点图 | `STOCK.md`，然后 `instances/<实例>/NODES.md` |
| A1 | 拉最新循环说明 | 在本仓根 `git pull --ff-only` |
| A2 | 读三件套 + 实例案例 | `LOOP.md` · `PLAYBOOK.md` · `PITFALLS.md` · `instances/<实例>/CASES.md` |
| A3 | 看最近运行 | `RUNS.md` → 最近一条 `runs/*.md`。先看连续选题是不是同一类 |
| A4 | 执行一轮 | 当前实例节点图指定的执行器入口（无窗口） |
| A5 | 推回本仓 | 脚本成功后 `git push`；失败不推空跑 |

## B. 选题与施工

| 步 | 动作 | 注意 |
|---|---|---|
| B1 | 选题 | 进行中的**业务案例**优先于交付工具。连续 3 轮交付工具则遵守 `LOOP.md` 队列闸。意义写不出就停 |
| B2 | 基线 | `git fetch` 之后以 origin 默认分支为基线。本地默认分支落后时不得拿它当合并起点。来源：`runs/20261204-1507-issue28-pr32-merge-210-smoke.md` · PR #32 |
| B3 | 独立工作树 / 分支 | 不在脏的主工作区里升版或打包。脏树要 stash 的，用完必须还原并写进记录。来源：`runs/20261204-1154-issue28-pr30-210.md` · PR #30 |
| B4 | 改码 | 只做可逆开发。禁写项见当前实例 README |
| B5 | 开或更新 PR | GitHub 为唯一一致性来源。Draft 不是已合并 |

交付工具 = 打包、签收绑定、迁移或生产门禁、就绪回执、执行器搬家。业务案例轮 = 改变该案例在真实入口上的业务行为或业务证据。把已有冒烟再跑一遍当回归，主题仍算交付工具。判据来源：16:18–23:42 连续 8 轮（PR #33–#39）只加固签收与门禁，业务案例没有新行为。`runs/20261204-1618-issue26-accept210-zpp39a-210.md` 起至 `runs/20261204-2342-issue23-production-seed-init-gate-210.md`。

## C. 验收槽（本循环终点，不上生产）

槽的 URL、冒烟脚本、签收参数见 `instances/<实例>/ACCEPTANCE.md`。

| 步 | 动作 | 注意 |
|---|---|---|
| C1 | 确认候选身份 | 只认包 manifest 的 `source_sha`。同轮若叠了打包修复，记录里写两个 SHA，不把功能 PR 的合并 SHA 当成运行身份。来源：`runs/20261204-1618-issue26-accept210-zpp39a-210.md` · PR #33 |
| C2 | 部署到验收槽 | 只用该实例既有部署脚本。不上生产。去活代码主机默认后，执行器须 export `SUDA_ACCEPT_HOST` / `SUDA_PROD_HOST`（见实例 `PITFALLS.md`）。来源：`runs/20261208-1245` · PR #104 |
| C3 | 业务行为冒烟 | 真实入口跑一次该功能的真实结果。接口注册、HTTP 200、单测通过都不算。脚本与通过条件在实例 `ACCEPTANCE.md` |
| C4 | 签收 | 回执必须绑定**本轮** PR 号；冒烟基址与验收槽相同。同轮若 deploy 超过一次或重新打包，签收包的 `artifact_id` 须与槽上 `artifact-manifest.json` 一致（可据槽 manifest 重打签收 tgz；`deploy1` 传自定义 tgz 仍会重打，以 deploy 日志输出为准）。来源：PR #34 · `runs/20261207-1845` · `runs/20261208-0623` · `runs/20261208-1553` |
| C3b | 执行节点 | `deploy1` / 业务冒烟只在可达 `suda210` 的工人跑（现行 Mac mini）。无路由节点只改码打包，不得把 SSH/HTTP 超时记成包缺陷。来源：`runs/20261206-1915-issue45-aion-plant-stock-defaults-210.md` · `instances/cnld/NODES.md` |
| C5 | 版本合并 | C4 通过后再合并。merge commit SHA 不得填进 build SHA。来源：`runs/20261204-1824-issue26-pr34-merge-main-210.md` · PR #34 |
| C6 | 回写 | PR 评论 + 一份 `runs/`。主理人参与次数目标 = 0 |

## D. 预测与偏差（每轮最重要的学习信号）

| 步 | 动作 |
|---|---|
| D1 | 动手前写三件事：会看到什么结果、哪一步最可能卡、用哪项存量 |
| D2 | 预测的卡点若发生并在同轮绕过，偏差写绕过了什么，不写「无」。17:25 之后多轮「与预测一致 / 偏差：无」，技术预测是准的，队列偏离被写成零偏差。来源：`runs/20261204-1725` 至 `runs/20261204-2342` |
| D3 | 一轮只留一份 `runs/`。执行器尾段并入同一文件，不另开一个时间戳。同一 PR 续验应写在指针文件名下或同文件续验段，勿并行 `2328`/`2325` 双文件名；`RUNS.md` 指针须有对应 `runs/` 详情。重复样本：PR #30 `1134`/`1154`；PR #133 `0030`/`0142`（见 `runs/20261209-0456`）；PR #154–#157 指针先于详情（见 `runs/20261210-0952`）；PR #160/`1056`、PR #166/`1620` 详情滞留功能分支直至整理轮 `1719`；PR #168/`1830` 仅指针直至整理轮 `2352`；PR #185 六续验同 SHA 路由失败（`0056`–`0628`，见 `runs/20261216-0730`）后 `0833` pass 仍属节点续验+业务合并（同型 PR #133 `0030`/`0142`）；PR #191–#194 槽验已合并但缺 `runs/` 直至整理轮 `2230` 自签收补全；整理轮计数整理轮前缀不误写为 `2349` |
| D4 | 早轮没有预测节的，整理时标「未写预测」，不补写成无偏差 |

## E. 自我改写（每轮内）

| 步 | 动作 |
|---|---|
| E1 | 出现更好做法就改本文件；出现已再次踩到的坑就补 `PITFALLS.md`。每条带出处 |
| E2 | 距上一轮整理轮满 6 个工作轮，或某条做法导致返工 → 整理轮（见 LOOP） |
| E3 | 实例专有的主机、路径、案例状态改 `instances/<实例>/`，不写回本文件 |

## F. 定时闸

- 存量密钥跑通一轮之后，才在**实例节点图允许自动作业的工人**上打开小时触发。
- 人正在使用的生产力机器上的计划任务保持停用。
