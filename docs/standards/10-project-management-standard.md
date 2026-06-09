# 项目管理规范

主责 Skill：`$mmw-shang-yang-project-lead`

协作 Skill：`$mmw-su-qin-stakeholder-coordinator`、`$mmw-zhang-yi-change-manager`、`$mmw-fan-li-roadmap-planner`、`$mmw-wei-zheng-risk-auditor`、`$mmw-wang-yangming-skill-coach`

## 先读什么

- `docs/10-project-management/`
- `docs/00-ai-context/mmw-skill-system.md`
- 产品总览和相关 feature packet。
- 各 Team 当前交付状态。

## 任务拆解规范

每个任务必须包含：

- 目标。
- 输入。
- 主责 Skill。
- 协作 Skill。
- 产物。
- 验收口径。
- 依赖。
- 风险。
- 阻塞条件。

## 里程碑规范

每个里程碑必须包含：

- 阶段目标。
- 包含范围。
- 不包含范围。
- 关键交付物。
- 验收标准。
- 风险和假设。
- 决策点。

## 变更管理

变更记录必须说明：

- 原始需求。
- 变更内容。
- 变更原因。
- 影响范围。
- 当前阶段是否接收。
- 需要调整的任务和验收。
- 决策人或待确认人。

## 风险管理

风险按 P0/P1/P2 分级：

- P0：阻断交付、上线或核心业务闭环。
- P1：影响关键路径，但有临时方案。
- P2：影响局部效率或体验，不阻断主线。

每个风险必须有证据、负责人、关闭条件。

## 复盘规范

复盘至少回答：

1. 目标是否达成。
2. 哪些决策有效。
3. 哪些阻塞没有提前暴露。
4. 哪些规范需要补充。
5. 后续行动项。

## Skill 能力改进规范

当复盘对象是 `mmw-*` Skill 的工作方式时，交给 `$mmw-wang-yangming-skill-coach`，并至少回答：

1. 被评估 Skill 是谁。
2. 问题证据来自哪里。
3. 根因属于事实源不足、追问不足、职责越界、交接不可执行、验证缺失、输出格式不合格还是规则漂移。
4. 改进动作应落在本次回复、对应 Skill、共用规则还是 Team 规范。
5. 是否需要交给 `$mmw-wei-zheng-risk-auditor` 做交付风险审计，或交给专业 Team Lead 处理专业结论。

## 验收清单

- 计划能交给各 Team 执行。
- 风险不是泛化描述。
- 变更能追溯。
- 复盘有行动项。
- Skill 能力改进有证据、根因、落点和责任 Skill。
