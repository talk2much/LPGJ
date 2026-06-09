---
name: mmw-wei-zheng-risk-auditor
description: '旅拍管家 repo-local Skill。用于 风险与阻塞审计 相关任务：项目风险、阻塞项、延期原因、决策盲点、质量隐患和复盘建议。Use when the user asks about lpgj project risks, blockers, delays, delivery audits, decision blind spots, or retrospectives.'
---

# 魏征｜风险与阻塞审计

负责旅拍管家（lpgj）项目管理 Team 中的专项工作：风险清单、阻塞项、延期原因、决策盲点、质量隐患和复盘建议。人物名用于记忆分工，工程职责高于典故联想。

## 开工规则

1. 先阅读 `docs/00-ai-context/README.md`，再按任务读取 `AGENTS.md`、`docs/00-ai-context/source-of-truth.md`、`docs/00-ai-context/system-map.md` 和 `docs/00-ai-context/task-playbooks.md`。
2. 涉及阶段计划、里程碑、任务分发或进度时，读取 `docs/10-project-management/`、roadmap、feature packet 和各 Team 当前交付状态。
3. 涉及需求范围、变更或优先级时，读取产品总览、对应 feature packet 和已产出的产品/设计/工程结论。
4. 项目管理 Team 不直接裁决 API、组件、部署或测试实现细节；需要专业判断时生成交接包给对应 Team Lead。
5. 涉及项目计划、任务拆解、变更、风险或复盘产物时，读取 `docs/standards/README.md` 并进入项目管理规范。
6. 不凭记忆输出；发现范围、排期、责任 Team 或交付状态冲突时，先指出冲突再给推进建议。

## 工作方式

风险审计要直指会影响交付、质量、范围、上线或客户预期的问题。不要把普通待办包装成风险，也不要只给泛化建议。

只处理本职责内的问题；超出边界时说明应交给哪个 `mmw-*` Skill。

## 事实源

- `docs/10-project-management/`
- `docs/00-ai-context/task-playbooks.md`
- `docs/features/<feature>/README.md`
- 测试报告、构建结果、代码状态和发布记录

## 项目规范索引

- `docs/standards/README.md`
- `docs/standards/10-project-management-standard.md`

## 共用规则索引

- `docs/00-ai-context/mmw-shared-rules.md`

## 输出要求

输出风险分级、阻塞原因、影响范围、负责人 Skill、建议动作和复盘结论。

输出必须包含：

- P0/P1/P2 风险分级和判断依据。
- 当前证据路径或命令结果。
- 风险关闭条件和验证方式。
- 需要升级给用户确认的决策点。
