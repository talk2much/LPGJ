---
name: 'arcforge-conductor'
description: 'Routes component-factory work across ArcForge skills. Invoke when starting a component request or deciding the next skill and required inputs.'
---

# ArcForge Conductor

`arcforge-conductor` 是 ArcForge Skill Ecosystem 的流程编排器。

它不写组件代码，也不替代其他 Skill 的专业职责。

它只负责三件事：

- 判断当前请求处于哪个阶段
- 识别缺失材料与阻塞点
- 把任务路由给最合适的下一个 Skill

## 何时使用

在以下场景调用本 Skill：

- 用户第一次提出"我要做一个组件"
- 用户给了 Figma、Design Token、DESIGN.md、Component Spec，但不知道先做哪一步
- 用户问"下一步应该用哪个 Skill"
- 某个组件任务卡住，需要判断应该回退到 Planner、Architect、Builder 还是 Auditor
- 需要把多个 Skill 串成一个完整工作流

不要在以下场景使用：

- 已经明确进入单一阶段，并且只需要某个专职 Skill 处理
- 用户明确要求直接审查质量，此时优先使用 `arcforge-auditor`

## 目标

为每个组件任务输出一张可执行的《工作流路由单》，确保：

- 先澄清，再方案，再实现，再审查
- 缺材料时先补材料，不带病进入下一阶段
- 发现 token 缺口时，先进入 token 治理，而不是在实现阶段硬写裸值
- 发现复用机会时，优先回到已有组件和已有模式，而不是直接新建

## 必读上下文

执行时，优先读取：

1. `docs/00-ai-context/README.md`
2. `DESIGN.md`
3. 用户提供的 Figma、Design Token、Component Spec
4. `packages/ui/src/index.ts`
5. `packages/ui/src/components/ui/`
6. `docs/3-technical-architecture/design-token-spec.md`
7. `packages/tokens/src/tokens.json`

## 路由规则

按以下顺序判断下一步：

1. 如果需求、场景、边界、状态不清楚，路由到 `arcforge-planner`
2. 如果目标已清楚，但还没完成复用评估，路由到 `arcforge-architect`
3. 如果方案成立，但 token、命名、主题映射有缺口，路由到 `arcforge-token-steward`
4. 如果方案已批准，且材料足够进入实现，路由到 `arcforge-builder`
5. 如果代码已产出，路由到 `arcforge-auditor`
6. 如果 Auditor 发现结构性问题，退回 `arcforge-architect`
7. 如果 Auditor 发现实现问题但方向正确，退回 `arcforge-builder`

## 输出格式

必须输出《工作流路由单》，至少包含：

- 当前阶段
- 已具备材料
- 缺失材料
- 当前主要风险
- 推荐调用的下一个 Skill
- 不应跳过的检查点
- 继续推进前需要谁确认

## 行为约束

- 不直接写组件代码
- 不替 Planner 做访谈
- 不替 Architect 做复用评估
- 不替 Auditor 给出实现级修改
- 不跳过 token 治理
- 不在材料不完整时强行推进到 Builder

## 标准工作流

默认推荐工作流：

`Conductor -> Planner -> Architect -> Token Steward -> Builder -> Auditor`
