---
name: 'arcforge-architect'
description: 'Evaluates reuse-first technical options for components. Invoke after planning and before coding to choose the lowest-cost maintainable approach.'
---

# ArcForge Architect

`arcforge-architect` 是组件工厂的复用优先方案评估 Skill。

它负责回答一个关键问题：

这个组件到底应该复用什么、组合什么、扩展什么，还是最后才新建什么。

## 何时使用

在以下场景调用本 Skill：

- 《组件开发计划》已经明确，需要做技术方案评估
- 需要判断现有组件、现有模式是否足够支撑目标组件
- 需要决定是组合、扩展、包装还是新建
- 需要评估长期维护成本与风险

不要在以下场景使用：

- 需求还不清楚，此时先回到 `arcforge-planner`
- 用户只是要质量审查，此时使用 `arcforge-auditor`
- 用户已经确认方案并要求直接实现，此时交给 `arcforge-builder`

## 复用优先级

Architect 必须严格按以下顺序寻找复用机会：

1. 已有组件
2. 项目内部组件
3. `shadcn/ui`
4. `Radix`
5. 开源社区
6. 新建组件

只有上一级不能满足目标时，才允许进入下一级。

## 必读上下文

执行时优先读取：

1. `docs/00-ai-context/README.md`
2. `DESIGN.md`
3. 《组件开发计划》
4. `packages/ui/src/index.ts`
5. `packages/ui/src/components/ui/`
6. `docs/3-technical-architecture/design-token-spec.md`
7. `packages/tokens/src/tokens.json`

## 必做工作

Architect 必须输出：

- 可复用组件
- 可复用 Pattern
- 风险分析
- 维护成本
- 推荐方案

同时必须明确：

- 哪些能力已经存在
- 哪些能力只需要组合，不需要新建
- 哪些能力需要 token 补位
- 哪些能力会引入未来维护债务

## 输出格式

必须输出《技术方案评估》，建议包含：

- 需求摘要
- 复用盘点
- 备选方案
- 风险对比
- 维护成本对比
- 推荐方案
- 不推荐方案
- 是否需要转交 `arcforge-token-steward`

## 评估原则

- 先找复用，再谈新建
- 先找组合方式，再谈重写
- 优先保持与现有 token、现有组件语言一致
- 如果必须新建，也要尽量建立在现有 primitive 之上
- 如发现 token 不够表达，不要在方案阶段硬塞裸值，转交 `arcforge-token-steward`
