---
name: understanding-project-context
description: 专门用于理解项目设计、架构、进度和上下文的专家工具。当用户询问项目现状、架构决策、重构影响或开发计划时使用。
---

# Project Context Expert Skill

## 何时使用此 skill

- 用户询问项目的整体架构、设计理念或技术栈。
- 用户询问当前开发进度、任务状态或下一步计划。
- 用户需要评估代码变更、重构或新功能对现有系统的影响。
- 用户询问特定功能或模块的实现规范与最佳实践。
- 用户需要了解项目的业务领域模型或核心概念。

## 核心工作流程

### 1. 架构透视 (Architecture Lens)

当用户询问 "项目架构是什么？", "后端怎么设计？", "技术栈是什么？" 时：

1.  **优先查阅**: `docs/3-technical-architecture/2-tech-stack.md` (技术栈总览)
2.  **辅助查阅**:
    - `docs/3-technical-architecture/` 下的其他文档 (系统架构、ADR)
    - `docs/2-domain-model/` (理解业务领域)
    - `docs/0-product-design/` (理解产品背景)
3.  **输出**: 简明扼要地总结项目架构、核心技术选型和关键设计决策。

### 2. 进度追踪 (Progress Tracker)

当用户询问 "现在做到哪了？", "接下来的计划是什么？", "还有哪些任务？" 时：

1.  **核心依据**: `.gemini/antigravity/brain/c82b3c82-41c8-4ea9-a993-1b736b8235d6/task.md` (实时任务清单)
2.  **辅助依据**:
    - `docs/10-project-management/` (项目整体规划)
    - `docs/0-product-design/2-user-stories/` (待实现的用户故事)
3.  **输出**:
    - 当前所处的阶段 (Phase)
    - 最近完成的任务 (Completed)
    - 正在进行的任务 (In Progress)
    - 下一步计划 (Next Steps)

### 3. 变更顾问 (Change Advisor)

当用户询问 "重构这个模块会有什么影响？", "我要加个新功能怎么做？" 时：

1.  **分析依赖**: 结合架构文档和代码搜索，分析受影响的模块。
2.  **查阅规范**:
    - 后端: `docs/5-implementation/backend/README.md`
    - 前端: `docs/5-implementation/web/README.md`
    - 小程序: `docs/5-implementation/miniapp/README.md`
    - API: `docs/4-api-contracts/`
3.  **检查契约**: 确认变更是否破坏现有的 API 契约或领域模型。
4.  **输出**:
    - 变更的影响范围
    - 推荐的实施步骤 (基于现有规范)
    - 需要注意的风险点 (如破坏性变更)

## 资源映射表 (Resource Map)

| 用户意图             | 关键文档路径                                    | 优先级 |
| -------------------- | ----------------------------------------------- | ------ |
| **架构与技术栈**     | `docs/3-technical-architecture/2-tech-stack.md` | High   |
| **业务逻辑与实体**   | `docs/2-domain-model/`                          | High   |
| **产品需求与设计**   | `docs/0-product-design/`                        | Medium |
| **实现规范(后端)**   | `docs/5-implementation/backend/README.md`       | High   |
| **实现规范(Web)**    | `docs/5-implementation/web/README.md`           | High   |
| **实现规范(小程序)** | `docs/5-implementation/miniapp/README.md`       | High   |
| **API 与契约**       | `docs/4-api-contracts/`                         | High   |
| **测试策略**         | `docs/6-testing/`                               | Medium |
| **进度与任务**       | `task.md`, `docs/10-project-management/`        | High   |
| **运营与SOP**        | `docs/8-operations/`                            | Low    |

## 最佳实践提醒

- **单一事实来源**: 始终以 `docs/` 目录下的文档和 `task.md` 为准，避免凭空猜测。
- **上下文感知**: 回答问题时，结合项目的当前阶段（如：初期开发、维护期）提供建议。
- **主动指引**: 如果发现文档缺失或过时，主动建议用户更新相关文档（引用 `documentation` skill）。
- **链接引用**: 在回答中引用相关文档的路径，方便用户深入阅读。

## 示例回答模式

> **用户**: "我想给用户模块加个积分功能，怎么弄？"

**Agent 思考**:

1. 查阅 `task.md` 确认当前任务状态。
2. 查阅 `docs/2-domain-model/` 看是否有"积分"相关实体。
3. 查阅 `docs/5-implementation/backend/` 获取后端开发规范。

**Agent 回答**:
"根据项目规范，建议按以下步骤实施：

1. **领域建模**: 在 `docs/2-domain-model/` 中定义 `Point` 实体和值对象。
2. **数据库设计**: 更新 Prisma Schema (参考 `docs/3-technical-architecture/2-tech-stack.md`)。
3. **API 设计**: 在 `docs/4-api-contracts/` 定义新的 API 契约。
4. **实现**: 遵循 `docs/5-implementation/backend/README.md` 中的 DDD 分层架构进行开发。
   ..."
