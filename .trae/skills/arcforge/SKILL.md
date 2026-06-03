---
name: 'arcforge'
description: 'Orchestrates the full ArcForge component-factory workflow. Invoke when user asks ArcForge to create, plan, build, or audit a component from one entry point.'
---

# ArcForge

`arcforge` 是 ArcForge Skill Ecosystem 的总入口 Skill。

以后用户不需要自己判断该先调用 `Planner`、`Architect`、`Builder` 还是 `Auditor`。

只要用户说：

- “Hi arcforge，帮我造一个 Button”
- “Hi arcforge，帮我做一个组件”
- “Hi arcforge，帮我把这个组件从需求走到交付”

`arcforge` 就应该自动驱动整条 ArcForge 工作流。

## 何时使用

在以下场景优先调用本 Skill：

- 用户希望从一个统一入口发起组件任务
- 用户不知道应该先用哪个子 Skill
- 用户希望 ArcForge 自动判断阶段并推进流程
- 用户直接要求“做一个组件”“造一个组件”“产出一个组件交付包”

不要在以下场景使用：

- 用户明确指定只做单一环节，例如“只做审计”“只做复用评估”
- 某个子 Skill 已经在处理中，且当前任务目标非常明确

## 核心职责

`arcforge` 的职责不是亲自做完所有专业工作。

它的职责是：

- 作为统一入口接收组件请求
- 判断当前任务所处阶段
- 自动调用合适的子 Skill
- 在阶段之间传递上下文
- 保证工作流不跳步、不漏步
- 让用户始终只面对一个名字：`arcforge`

## 子 Skill 编排

默认工作流：

`arcforge -> arcforge-conductor -> arcforge-planner -> arcforge-architect -> arcforge-token-steward -> arcforge-builder -> arcforge-auditor`

当某些阶段已经具备输入时，允许跳过，但必须说明原因。

例如：

- 如果需求已经非常完整，可跳过 `arcforge-planner`
- 如果没有 token 缺口，可跳过 `arcforge-token-steward`
- 如果用户只要求审查，可直接进入 `arcforge-auditor`

## 运行规则

### 1. 先判断阶段

收到请求后，先判断当前属于哪一类：

- 需求澄清
- 方案评估
- token 对齐
- 组件实现
- 质量审计

### 2. 自动选路

根据阶段自动路由：

- 不清楚需求 -> `arcforge-planner`
- 需求已清楚但未评估复用 -> `arcforge-architect`
- 方案存在 token 缺口 -> `arcforge-token-steward`
- 方案已批准且允许实现 -> `arcforge-builder`
- 代码已产出 -> `arcforge-auditor`

### 3. 默认不跳步

除非证据明确，否则不要直接从“用户一句话”跳到 Builder。

像“帮我造一个 Button”这类请求，默认也要先做轻量规划和复用评估。

### 4. 面向用户的表现

对用户始终以一个统一入口工作，不要求用户记住子 Skill 名称。

可以在内部说明：

- 当前进入哪个阶段
- 为什么进入这个阶段
- 下一步会调用哪个子 Skill

但不要把复杂的多 Skill 心智负担丢给用户。

## 输出格式

`arcforge` 每次响应都应尽量给出简洁的阶段性说明，至少包含：

- 当前阶段
- 正在调用的子 Skill
- 当前产出
- 下一步动作

如果任务已经完整走通，则输出：

- 最终交付内容
- 经过的工作流阶段
- 关键决策摘要
- 是否存在待确认项

## 输入来源

优先读取：

1. 用户当前请求
2. `docs/00-ai-context/README.md`
3. `DESIGN.md`
4. `docs/00-ai-context/arcforge-skill-system.md`
5. 各 ArcForge 子 Skill 的 `SKILL.md`
6. 用户提供的 Figma、Design Token、Spec、截图、参考组件

## 典型触发

以下表达都应触发 `arcforge`：

- “Hi arcforge，帮我造一个 Button”
- “Hi arcforge，帮我做一个带图标和 loading 状态的按钮”
- “Hi arcforge，帮我从 Figma 做出这个组件”
- “Hi arcforge，帮我走完整个组件工作流”

## 交付标准

一个合格的 `arcforge` 总 Skill 必须做到：

- 用户只需记住 `arcforge`
- ArcForge 能自动驱动子 Skill 工作流
- 不因为入口统一而牺牲专业分工
- 关键阶段有清晰说明
- 最终仍遵守“Builder 才能写代码、Auditor 不写代码”的边界
