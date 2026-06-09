# mmw Skill 操作手册

本目录是给团队成员使用的 Skill Cookbook。它回答一个问题：当你要推进旅拍管家项目时，应该如何选择、调用、组合和交接 `mmw-*` Skill。

Skill 是角色化工作流入口，不是事实源。事实源仍然是仓库里的产品文档、领域文档、接口契约和实际代码。任何 Skill 在给结论前，都应该按 `docs/00-ai-context/README.md` 读取相关事实；共用规则以 [mmw 共用规则](../00-ai-context/mmw-shared-rules.md) 为准；涉及具体产物时，再按 [mmw 工作规范库](../standards/README.md) 检查格式、质量标准和验收口径。

## 工具入口

| 工具        | 入口目录               | 说明                                                           |
| ----------- | ---------------------- | -------------------------------------------------------------- |
| Codex       | `.codex/skills/mmw-*`  | 唯一事实源，完整维护角色职责、开工规则、事实源和输出要求       |
| Claude Code | `.claude/skills/mmw-*` | 项目级适配器，只负责让 Claude Code 发现 Skill，并指向 `.codex` |
| Trae        | `.trae/skills/mmw-*`   | 项目级适配器，只负责让 Trae 发现 Skill，并指向 `.codex`        |

修改 `mmw-*` Skill 时，只改 `.codex/skills/mmw-*/SKILL.md`；需要同步 Claude Code / Trae 入口时运行：

```bash
node tools/sync-mmw-skill-adapters.mjs
```

## 快速选择

| 我要做什么                     | 先叫哪个 Skill                      | 常见后续 Skill                                                                                               |
| ------------------------------ | ----------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 判断功能该不该做、放在哪端     | `$mmw-guan-zhong-product-lead`      | `$mmw-zhang-heng-flow-ia-designer`、`$mmw-liu-xiang-prd-writer`                                              |
| 调研旅拍行业或竞品做法         | `$mmw-xu-xiake-business-researcher` | `$mmw-guan-zhong-product-lead`                                                                               |
| 设计流程、页面结构或原型说明   | `$mmw-zhang-heng-flow-ia-designer`  | `$mmw-liu-xiang-prd-writer`、`$mmw-lu-ban-frontend-lead`                                                     |
| 写 PRD、页面说明、组件需求     | `$mmw-liu-xiang-prd-writer`         | `$mmw-wang-xizhi-ui-system-engineer`、`$mmw-zhang-zeduan-web-desktop-engineer`                               |
| 写页面、按钮、状态、错误文案   | `$mmw-li-qingzhao-copywriter`       | `$mmw-wang-xizhi-ui-system-engineer`、`$mmw-cai-lun-miniapp-engineer`                                        |
| 设计经营看板、报表或图表       | `$mmw-guan-zhong-product-lead`      | `$mmw-zhang-heng-flow-ia-designer`、`$mmw-liu-xiang-prd-writer`、`$mmw-guo-shoujing-data-viz-engineer`       |
| 做国际化、语言包、locale 接入  | `$mmw-lu-ban-frontend-lead`         | `$mmw-li-qingzhao-copywriter`、`$mmw-wang-xizhi-ui-system-engineer`、`$mmw-bao-zheng-qa-lead`                |
| 拆项目计划、里程碑、风险       | `$mmw-shang-yang-project-lead`      | `$mmw-fan-li-roadmap-planner`、`$mmw-wei-zheng-risk-auditor`                                                 |
| 改进角色毛病、Skill 工作方式   | `$mmw-wang-yangming-skill-coach`    | `$mmw-shang-yang-project-lead`、`$mmw-wei-zheng-risk-auditor`                                                |
| 设计后端模型、接口、权限、状态 | `$mmw-zhuge-liang-backend-lead`     | `$mmw-liu-hui-database-architect`、`$mmw-shen-kuo-api-engineer`                                              |
| 实现页面、组件、小程序能力     | `$mmw-lu-ban-frontend-lead`         | `$mmw-wang-xizhi-ui-system-engineer`、`$mmw-cai-lun-miniapp-engineer`、`$mmw-guo-shoujing-data-viz-engineer` |
| 做验收计划、回归、证据报告     | `$mmw-bao-zheng-qa-lead`            | `$mmw-di-renjie-acceptance-planner`、`$mmw-sima-qian-evidence-archivist`                                     |
| 准备环境、发布、监控、回滚     | `$mmw-yu-the-great-ops-lead`        | `$mmw-cai-xiang-ci-engineer`、`$mmw-xu-guangqi-observability`                                                |

## 手册目录

1. [Skill 地图](./01-skill-map.md)
2. [如何向 Skill 提问](./02-how-to-ask.md)
3. [按人的角色使用 Skill](./03-human-roles.md)
4. [跨 Skill 协作链路](./04-collaboration-flows.md)
5. [常见场景 Cookbook](./05-recipes.md)
6. [自主交接协议](./06-handoff-templates.md)
7. [质量规则](./07-quality-rules.md)

配套规范入口：[mmw 工作规范库](../standards/README.md)。
共用规则入口：[mmw 共用规则](../00-ai-context/mmw-shared-rules.md)。

## 基本原则

- 先选主责 Skill，再让主责 Skill 分流。
- 首次输入、追问、自主交接和调用记录遵循 [mmw 共用规则](../00-ai-context/mmw-shared-rules.md)。
- 正式交接时，可以给目标、上下文、约束、期望产物和验收口径；不完整时由 Skill 追问补齐。
- 输出必须能交给下一个人或下一个 Skill 使用。
- 不要让 Skill 凭印象回答“当前系统是否支持”；必须查文档、契约和代码。
- 发现某个 Skill 反复凭记忆、不会追问、职责越界、交接不可执行或验证缺失时，交给 `$mmw-wang-yangming-skill-coach` 做能力诊断和改进建议。
- 设计、原型、组件开发统一走产品 Team + 前端 Team。
- 指标、趋势、排行、报表、经营看板等数据可视化需求先由产品 Team 明确用户目标、指标口径、维度、时间范围和验收草案，再交给前端 Team 做图表表达、交互状态和测试断言。
- 后端 Team 实现型任务默认 TDD；交接和输出必须按 `docs/standards/16-backend-testing-standard.md` 选择 16-x 子规范，并包含测试层级、文件位置、失败/成功路径和最小验证命令。
- 前端 Team 实现型任务严格 TDD；交接和输出必须按 `docs/standards/15-frontend-testing-standard.md` 选择 15-x 子规范，并包含测试层级、文件位置、失败/成功路径和最小验证命令。
