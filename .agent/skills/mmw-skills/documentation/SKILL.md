---
name: managing-documentation
description: 提供各类标准化项目文档模板（PRD、领域模型、API 契约等）的专家工具。当用户需要编写文档、选择模板或规范文档结构时使用。
---

# Managing Documentation Skill

## 📖 概述

本 Skill 提供项目各类文档的标准模板和编写指南,包括:

- 领域模型文档
- API 合同文档
- 产品需求文档 (PRD)
- 架构设计文档
- 标准操作流程 (SOP)
- 测试计划文档
- 规划文档
- 工作记录 (Walkthrough)

## 何时使用此 Skill

- 需要为新功能或模块编写 **PRD (产品需求文档)**。
- 需要定义系统的 **领域模型 (Domain Model)** 和业务规则。
- 需要编写或规范后端 **API 契约 (API Contract)**。
- 需要记录开发过程中的 **工作细节 (Walkthrough)** 或 **架构决策 (ADR)**。
- 需要查找并应用项目标准的文档模板。

## 🏗️ 文档架构

项目采用基于 DDD 分层的 **11 层文档架构**。

> [!NOTE]
> 完整的目录树结构和每一层的详细职责定义，已被统一维护在 **[Documentation Structure](../shared/documentation-structure.md)** 中。

### 📋 最佳实践 (Best Practices)

#### 1. 产品设计 (0-product-design)

- **capabilities/ (能力模型)**: 存放**长期有效**的业务规则和状态机定义。它是系统的"法律"，不随迭代轻易改变。
- **flows/ (业务流程)**: 存放**长期且完整**的用户/系统交互流程图。它描述系统"怎么做"。
- **versions/v[X]/ (迭代版本)**: 存放当期迭代的 **User Stories (用户故事)** 和 **Requirements (需求)**。它引用 capabilities 和 flows，圈定本期"做什么"。

> [!TIP]
> **Flow vs. Story**: Flow 是地图，Story 是导航指令。不要在 v1 中重画 Flow，而是应该在 flows/ 中更新 Flow，并在 v1 中引用它。

#### 2. 数据库设计 (Database Schema)

数据库设计在不同层级有不同的体现形式，请勿混淆：

- **2-domain-model/**: **逻辑模型** (Conceptual Model)。关注业务实体(Entity)和关系(Aggregate)，不关注具体表结构。
- **3-technical-architecture/database/**: **技术概设** (Physical Design)。关注 Table Schema 定义、ER 图、命名规范、分库分表策略。
- **5-implementation/backend/prisma/**: **物理实现** (Implementation)。关注最终落地的 `schema.prisma` 文件和 Migration 脚本。

### 模板与目录对应关系

| 模板类型            | 放置目录                             |
| ------------------- | ------------------------------------ |
| PRD 产品需求文档    | `0-product-design/v[X]/`             |
| 领域模型文档        | `2-domain-model/`                    |
| 架构设计文档        | `3-technical-architecture/`          |
| API 契约文档        | `4-api-contracts/`                   |
| 测试计划文档        | `6-testing/`                         |
| SOP 操作流程        | `8-operations/sop/`                  |
| 规划文档 (Planning) | `10-project-management/`             |
| Issue/Bug/客诉      | `10-project-management/issues/`      |
| Walkthrough         | `10-project-management/walkthrough/` |

---

## 📋 模板索引

### 1. 领域模型文档 (Domain Model)

**适用场景**:

- 定义业务领域的核心概念和实体
- 描述领域对象的属性、关系和约束
- 建立通用语言 (Ubiquitous Language)

**关键要素**:

- 实体 (Entity) 定义
- 值对象 (Value Object) 定义
- 领域关系图 (Mermaid)
- 业务规则和约束

---

### 2. API 合同文档 (API Contract)

**适用场景**:

- 定义 RESTful API 接口规范
- 描述请求/响应格式
- 说明错误码和访问控制

**关键要素**:

- HTTP 方法和路径
- 请求参数 (Path / Query / Body)
- 响应结构和示例
- 错误处理和状态码
- 访问控制说明

---

### 3. 产品需求文档 (PRD)

**适用场景**:

- 描述新功能或模块的需求
- 定义用户故事和验收标准
- 说明业务流程和交互逻辑

**关键要素**:

- 背景和目标
- 范围定义 (In Scope / Out of Scope)
- **引用 Capabilities** (长期业务规则)
- **引用 Client Flows** (用户业务流程)
- 验收标准 (BDD 格式)

### 3.1 AI 友好型文档架构 (推荐)

为提升 AI 理解效率和文档维护性，推荐采用 **Capabilities + Flows + Versions** 三维架构：

| 目录/类型       | 描述         | 作用                                                                     |
| :-------------- | :----------- | :----------------------------------------------------------------------- |
| `capabilities/` | **能力模型** | 定义系统**能做什么**。包含长期有效的业务规则、状态机。AI 的"知识库"。    |
| `flows/`        | **业务流程** | 定义用户**怎么做**。包含 Mermaid 流程图、交互节点。AI 的"导航图"。       |
| `v1/`, `v2/`    | **版本 PRD** | 定义本期**做什么**。引用 Cap/Flow，圈定范围，定义验收标准。AI 的"工单"。 |

**优势**:

- **减少 Token 消耗**: AI 仅需读取相关 Capability，无需阅读历史版本 PRD。
- **避免规则冲突**: 业务规则单一来源 (SSOT)。
- **明确任务边界**: PRD 专注交付范围和验收。

---

### 4. 架构设计文档 (Architecture)

**适用场景**:

- 描述系统架构设计
- 说明技术选型和设计决策
- 定义模块划分和接口

**关键要素**:

- 系统架构图
- 技术栈说明
- 模块/组件设计
- 接口定义
- 部署架构
- 非功能性需求 (性能、安全、可扩展性)

---

### 5. 标准操作流程 (SOP)

**适用场景**:

- 定义运维操作标准流程
- 描述应急响应步骤
- 规范日常运维任务

**关键要素**:

- 流程目标和适用范围
- 前置条件和权限要求
- 详细操作步骤
- 验证和回滚步骤
- 常见问题处理

---

### 6. 测试计划文档 (Test Plan)

**适用场景**:

- 制定功能测试计划
- 定义测试策略和覆盖范围
- 描述测试环境和数据

**关键要素**:

- 测试目标和范围
- 测试策略 (单元测试、集成测试、E2E 测试)
- 测试用例设计
- 测试环境配置
- 验收标准

---

### 7. 规划文档 (Planning)

**适用场景**:

- 制定项目或功能的开发计划
- 定义里程碑和交付物
- 分配任务和资源

**关键要素**:

- 项目背景和目标
- 里程碑定义
- 任务分解 (WBS)
- 时间表 (Gantt 图)
- 风险识别和应对

---

### 8. 工作记录 (Walkthrough)

**适用场景**:

- 记录开发过程和决策
- 总结遇到的问题和解决方案
- 分享经验和最佳实践

**关键要素**:

- 工作概述
- 关键步骤记录
- 遇到的问题和解决方案
- 经验总结
- 参考资料

---

## 🌲 模板选择决策树

使用以下决策树快速选择合适的模板:

```mermaid
graph TD
    Start[需要创建什么文档?] --> Q1{文档类型?}

    Q1 -->|业务需求| PRD[PRD 模板]
    Q1 -->|系统设计| Q2{设计层次?}
    Q1 -->|运维流程| SOP[SOP 模板]
    Q1 -->|测试相关| Test[测试计划模板]
    Q1 -->|工作记录| Walk[Walkthrough 模板]
    Q1 -->|项目规划| Plan[Planning 模板]

    Q2 -->|业务领域| Domain[领域模型模板]
    Q2 -->|API 接口| API[API 合同模板]
    Q2 -->|系统架构| Arch[架构设计模板]

    PRD --> Action[查看对应模板]
    SOP --> Action
    Test --> Action
    Walk --> Action
    Plan --> Action
    Domain --> Action
    API --> Action
    Arch --> Action
```

---

## 📚 使用步骤

### 步骤 1: 确定文档类型

根据需要创建的文档内容,使用决策树选择合适的模板类型。

### 步骤 2: 创建文档结构

基于模板创建文档骨架:

**领域模型模板示例:**

````markdown
---
title: [领域名称] 领域模型
version: 1.0.0
status: Draft
created: YYYY-MM-DD
updated: YYYY-MM-DD
---

# [领域名称] 领域模型

## 概述

[简要描述该领域的核心职责]

## 实体 (Entities)

### [实体名称]

- **描述**: [实体说明]
- **唯一标识**: [ID 字段]
- **属性**:
  - `field1`: [类型] - [说明]
  - `field2`: [类型] - [说明]

## 关系图

```mermaid
erDiagram
    ENTITY1 ||--o{ ENTITY2 : has
```
````

## 业务规则

1. [规则描述]

````

**API 合同模板示例:**
```markdown
---
title: [功能名称] API
version: 1.0.0
status: Draft
created: YYYY-MM-DD
---

# [功能名称] API

## 接口列表

### 创建资源

**端点**: `POST /api/v1/resources`

**请求参数**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| name   | string | 是 | 资源名称 |

**响应示例**:
```json
{
  "id": "res_001",
  "name": "Resource"
}
````

**错误码**:

- `400` - 参数错误
- `401` - 未认证
- `403` - 权限不足

````

### 步骤 3: 填充内容

1. 复制模板内容
2. 根据实际需求填充各部分内容
3. 确保符合文档核心规范
4. 完成元数据填写(版本、状态、日期)

### 步骤 4: 审查清单

使用以下清单,确保文档质量:
- [ ] 元数据完整
- [ ] 命名规范正确
- [ ] 中英文混排美观
- [ ] 无敏感信息
- [ ] 链接有效
- [ ] 代码示例准确

---

## 🔍 最佳实践

### 1. 保持简洁

- 文档应简明扼要,避免冗余
- 使用列表和表格提高可读性
- 复杂内容使用图表辅助说明

### 2. 保持一致性

- 术语使用保持一致
- 引用路径使用相对路径
- 代码示例与实际代码同步

### 3. 及时更新

- 代码变更后同步更新文档
- 定期审查文档状态
- 过时文档及时标记为 Archived

### 4. 分层引用

- 避免重复文档内容
- 使用引用链接关联相关文档
- 建立清晰的文档依赖关系

---

## 📝 通用文档格式规范

### 元数据 (YAML Frontmatter)

```yaml
---
title: 文档标题
version: 1.0.0
status: Draft | Review | Approved | Archived
author: 作者名称
created: YYYY-MM-DD
updated: YYYY-MM-DD
tags: [tag1, tag2]
---
````

### 文档结构

```markdown
# 一级标题 (文档主标题)

## 概述

[简要说明文档目的和范围]

## 核心内容

[按逻辑组织的主要内容]

### 子章节

[详细内容]

## 参考资料

- [相关文档链接]
```

### Markdown 格式指南

**代码块:**

````markdown
```typescript
// 代码示例
const example = 'value'
```
````

**表格:**

```markdown
| 列1 | 列2 | 列3 |
| --- | --- | --- |
| 值1 | 值2 | 值3 |
```

**提示框:**

```markdown
> [!NOTE]
> 提示信息

> [!WARNING]
> 警告信息

> [!IMPORTANT]
> 重要信息
```

**Mermaid 图表:**

````markdown
```mermaid
graph LR
    A --> B
    B --> C
```
````

---

## 📖 示例: 创建 API 文档的完整流程

```markdown
1. 确认需要创建 API 文档
2. 选择 API 合同模板
3. 创建新文档
   - 路径: docs/api/[功能名]-apis.md
   - 填充元数据
   - 按模板章节填写内容
4. 审查确认
   - 检查元数据完整性
   - 验证中英文混排格式
   - 确认示例代码准确性
```

---

**提示**: 如果模板不完全符合你的需求,可以基于模板进行调整,但请确保核心规范要求得到满足。

---

## 📁 模板文件

本 Skill 提供以下可直接使用的模板文件:

### 业务需求类

- [PRD 产品需求文档模板](templates/prd-template.md)

### 系统设计类

- [领域模型文档模板](templates/domain-model-template.md)
- [API 契约文档模板](templates/api-contract-template.md)
- [架构设计文档模板](templates/architecture-template.md)

### 运维与测试类

- [SOP 标准操作流程模板](templates/sop-template.md)
- [测试计划文档模板](templates/test-plan-template.md)

### 项目管理类

- [项目规划文档模板](templates/planning-template.md)
- [Issue/Bug/客诉模板](templates/issue-template.md)
- [工作记录 (Walkthrough) 模板](templates/walkthrough-template.md)

**使用方式**: 复制对应模板文件内容，根据实际需求填充各部分内容。
