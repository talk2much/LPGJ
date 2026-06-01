# ArcForge Skill System

面向 `React + TypeScript + Tailwind + shadcn/ui` 组件工厂的本地 Skill 体系设计。

本文档不直接生成组件代码。

本文档的目标是把组件开发拆成一组可长期演进、可独立调用、可组合协作的 Skill。

## 1. 最终 Skill 架构图

```text
ArcForge
├── ArcForge
├── Conductor
├── Planner
├── Architect
├── Token Steward
├── Builder
└── Auditor
```

结论：

- 新增总 Skill：`arcforge`，作为统一入口，负责驱动整个工作流
- 保留你原来最核心的四个生产 Skill：`Planner / Architect / Builder / Auditor`
- 新增 `Conductor`：负责流程编排，避免设计师面对多个 Skill 不知道先叫谁
- 新增 `Token Steward`：负责 token 治理，避免组件实现阶段临时写死样式，破坏长期维护

## 2. 每个 Skill 的职责定义

| Skill                    | 核心职责                                  | 是否允许写代码 | 主要输出                         |
| ------------------------ | ----------------------------------------- | -------------- | -------------------------------- |
| `arcforge`               | 总入口、自动分发阶段、驱动子 Skill 工作流 | 否             | 阶段推进与最终交付摘要           |
| `arcforge-conductor`     | 判断阶段、识别缺料、决定下一步            | 否             | 《工作流路由单》                 |
| `arcforge-planner`       | 访谈、反问、澄清需求、发现边界            | 否             | 《组件开发计划》                 |
| `arcforge-architect`     | 复用优先评估、方案对比、维护成本分析      | 否             | 《技术方案评估》                 |
| `arcforge-token-steward` | token 语义、命名、层级与 dark mode 对齐   | 否             | 《Token 对齐报告》               |
| `arcforge-builder`       | 基于批准方案生成组件交付包                | 是             | 组件代码、stories、tests、README |
| `arcforge-auditor`       | 质量审查、评分、问题清单、改进建议        | 否             | 《质量审计报告》                 |

## 3. 每个 Skill 的目录结构

当前 MVP 采用最小可用结构，每个 Skill 一个目录、一个 `SKILL.md`：

```text
.trae/skills/
├── arcforge/
│   └── SKILL.md
├── arcforge-conductor/
│   └── SKILL.md
├── arcforge-planner/
│   └── SKILL.md
├── arcforge-architect/
│   └── SKILL.md
├── arcforge-token-steward/
│   └── SKILL.md
├── arcforge-builder/
│   └── SKILL.md
└── arcforge-auditor/
    └── SKILL.md
```

## 4. 每个 Skill 的 SKILL.md

本地已创建以下 Skill 文件：

- `.trae/skills/arcforge/SKILL.md`
- `.trae/skills/arcforge-conductor/SKILL.md`
- `.trae/skills/arcforge-planner/SKILL.md`
- `.trae/skills/arcforge-architect/SKILL.md`
- `.trae/skills/arcforge-token-steward/SKILL.md`
- `.trae/skills/arcforge-builder/SKILL.md`
- `.trae/skills/arcforge-auditor/SKILL.md`

设计重点：

- 每个 Skill 单一职责
- 每个 Skill 可独立调用
- 每个 Skill 输出结构化结果
- Builder 之外的 Skill 不写组件代码
- Planner 使用设计师语言
- Architect 强制遵守复用优先级
- Builder 强制输出完整交付包
- Auditor 严格只审查不实现

## 5. Skill 之间的调用关系

默认主链路：

```text
ArcForge
  -> Conductor
  -> Planner
  -> Architect
  -> Token Steward
  -> Builder
  -> Auditor
```

对用户暴露的统一入口：

```text
User
  -> ArcForge
```

内部执行主链路：

```text
Conductor
  -> Planner
  -> Architect
  -> Token Steward
  -> Builder
  -> Auditor
```

常见回路：

```text
Auditor -> Builder
Auditor -> Architect
Architect -> Planner
```

## 6. 推荐集成的开源 Skill / 工具

### 6.1 shadcn MCP

- 用途：让 AI 直接检索 Registry、搜索组件、安装组件、比较来源
- 优点：官方支持、多 Registry、天然适合 Architect 与 Builder 阶段
- 缺点：它是 MCP，不是完整工作流 Skill；仍需要你自己的流程约束
- 是否应该集成：是，优先级最高
- 集成方式：作为 `arcforge-architect` 与 `arcforge-builder` 的基础工具层使用
- 参考：[shadcn MCP Server](https://ui.shadcn.com/docs/mcp)

### 6.2 Storybook MCP / Storybook AI

- 用途：让 AI 读取现有组件文档、生成 stories、运行 story 测试、做 a11y 审查
- 优点：非常适合 Auditor，也能反向帮助 Builder 补 stories
- 缺点：目前仍偏 React + Storybook 工作流，需要你先把 Storybook 建起来
- 是否应该集成：是，优先级很高
- 集成方式：在组件工厂 MVP 稳定后接入 `@storybook/addon-mcp`
- 参考：[Storybook AI / MCP](https://storybook.js.org/docs/ai)

### 6.3 shadcndesign / shadcnfigma Agent Skills

- 用途：Figma frame -> 代码、Figma variables -> 代码变量
- 优点：对 Figma 到组件的转换路径很成熟，能作为 Builder 的外部参考
- 缺点：不是开源，属于商业方案；不适合直接作为你企业组件工厂的唯一基础
- 是否应该集成：不直接集成，但强烈建议参考其工作流设计
- 集成方式：借鉴它的“先映射本地组件、再补缺失依赖、最后审查”的流程思想
- 参考：[shadcndesign Agent Skills](https://www.shadcndesign.com/docs/agent-skills)
- 参考：[shadcnfigma Setup](https://www.shadcnfigma.io/docs/agent-skills/setup)

### 6.4 Figma-to-Code Agent

- 用途：从 Figma 抽取设计并生成 React / Tailwind 代码
- 优点：开源、具备 MCP 能力、适合作为 Figma 输入桥接参考
- 缺点：更像“设计转代码引擎”，对企业级组件工厂的治理约束不足
- 是否应该集成：可选，适合做实验性输入层
- 集成方式：不要直接托管主流程，可作为 `arcforge-builder` 的外部参考实现
- 参考：[figma-to-code-agent](https://github.com/lewiscutey/figma-to-code-agent)

### 6.5 Project Planner 类开源 Skill

- 用途：给 AI 任务分阶段、写计划、沉淀结构化工作流
- 优点：适合吸收“计划先行、状态可追踪”的方法论
- 缺点：通用规划 Skill 往往不懂你的设计语言、token 规则和组件工厂边界
- 是否应该集成：部分吸收，不建议直接照搬
- 集成方式：借鉴其输出模板与阶段流转方式，能力收编进 `arcforge-conductor` 与 `arcforge-planner`
- 参考：[claude-project-planner](https://github.com/flight505/claude-project-planner)
- 参考：[workplans](https://github.com/agnostical/workplans)

### 6.6 React Best Practices / React Agent Skills

- 用途：为 React 组件生成与审查提供性能、结构和测试约束
- 优点：能显著提高 Builder 与 Auditor 的下限
- 缺点：更偏工程最佳实践，不理解你的设计体系本身
- 是否应该集成：是，但只作为 Builder / Auditor 的“工程护栏”
- 集成方式：将其关键规则转化为 Builder 和 Auditor 的检查点
- 参考：[react-agent-skills](https://github.com/thongdn-it/react-agent-skills)
- 参考：[Vercel React Best Practices 安装说明](https://aihola.com/article/vercel-react-best-practices-ai-agents)

## 7. 推荐目录结构

```text
.trae/
└── skills/
    ├── arcforge/
    ├── arcforge-conductor/
    ├── arcforge-planner/
    ├── arcforge-architect/
    ├── arcforge-token-steward/
    ├── arcforge-builder/
    └── arcforge-auditor/

docs/
└── component-factory/
    ├── plans/
    ├── architecture/
    ├── token-decisions/
    └── audit-reports/

packages/
├── tokens/
│   └── src/tokens.json
└── ui/
    └── src/
        ├── components/
        │   ├── ui/
        │   ├── patterns/
        │   └── composites/
        ├── stories/
        ├── tests/
        └── README/
```

## 8. 推荐开发路线图

### Phase 1: 建立基础流程

- 完成 7 个 Skill 的最小版
- 先把 `arcforge` 做成统一入口
- 先让 Planner / Architect / Builder / Auditor 形成闭环

### Phase 2: 建立 token 治理闭环

- 把 Token Steward 正式接入主流程
- 建立 light / dark 成对检查

### Phase 3: 建立 Storybook 与审查闭环

- 接入 Storybook
- 建立 story 模板、状态模板、审计模板

### Phase 4: 建立本地知识沉淀能力

- 把计划、方案、审计报告沉淀到固定目录
- 让下一次组件开发能直接复用上一次的方法与结论

## 9. MVP 版本建议

MVP 只做这 6 件事：

- 建好 `arcforge` 总入口
- 建好 6 个 Skill
- 统一所有组件需求先走 Planner
- 强制 Architect 做复用评估
- Builder 交付 `component + stories + tests + README`
- Auditor 出结构化评分报告

## 10. 长期演进路线

长期建议按以下方向演进：

- 从“组件生成”升级到“组件工厂治理”
- 从“单组件交付”升级到“模式、token、文档、审计四位一体”
- 从“人工发现问题”升级到“审查规则半自动化”
- 从“单次产出”升级到“可复用的本地知识资产”

最终形态不是一个会写 Button 的 Skill。

而是一套能持续吸收设计规则、代码规则、token 规则和发布规则的组件工厂操作系统。
