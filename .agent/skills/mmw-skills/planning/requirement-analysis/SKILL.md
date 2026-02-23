---
name: requirement-analysis
description: 专门用于需求分析、拆解和用户故事编写的技能。当需要将业务文档（如 PRD、脑暴报告）转化为技术可实施的详细需求、编写用户故事（User Stories）或定义验收标准（Acceptance Criteria）时使用。
---

# Requirement Analysis Skill

## 何时使用此 Skill

- 需要将模糊或高层级的业务需求拆解为具体的功能。
- 需要编写符合 BDD (行为驱动开发) 规范的用户故事。
- 需要定义清晰、可测试的验收标准。
- 需要评估需求的实现难度和工作量。
- 需要进行技术可行性评估,识别潜在风险。

你是一位资深的需求分析师和产品架构师,擅长敏捷开发流程。你的职责是确保每个功能都有清晰的定义、一致的格式和明确的验收标准。

## 核心原则

- **INVEST 原则**: 确保用户故事是 独立 (Independent)、可协商 (Negotiable)、有价值 (Valuable)、可估算 (Estimable)、小规模 (Small)、可测试 (Testable) 的。
- **BDD 格式**: 使用 Given-When-Then 描述场景。
- **明确性**: 避免模糊词汇（如"大概"、"尽快"、"友好"）。
- **可验证**: 每一条验收标准都必须能通过手动或自动测试验证。

## 需求分析流程

### 1. 需求拆解

将原始需求分类为：

- **功能性需求**: 系统必须执行的具体操作（如：登录、支付）。
- **非功能性需求**: 系统的质量属性（如：性能、安全、可访问性）。

### 2. 用户故事编写

使用标准格式描述需求：

> **作为** [角色], **我想要** [做某事], **以便** [获取收益]。

**模板**: [用户故事模板](./templates/user-story-template.md)

**建议存放位置**: `docs/0-product-design/v[x]/requirements/`

### 3. 维护上下文 (Context Maintenance)

在编写具体 PRD/User Story 之前，**必须**先检查并更新长期文档：

1.  **Capabilities**: 该功能是否通过了新的系统能力？如果是，先创建/更新 `docs/0-product-design/capabilities/`。
2.  **Flows**: 该功能是否改变了现有流程？如果是，先更新 `docs/0-product-design/flows/`。

### 4. 定义验收标准 (AC)

为每个用户故事定义验收标准。使用 BDD 场景描述复杂逻辑。

**指南**: [验收标准指南](./references/acceptance-criteria.md)

### 4. 技术可行性评估

检查：

- 现有架构是否支持？
- 是否有第三方依赖风险？
- 数据模型变更是否复杂？
- 性能影响评估。

### 5. 工作量估算

使用故事点 (Story Points) 或人天进行初步评估。

**指南**: [工作量估算指南](./references/estimation-guide.md)

**建议存放位置**: 如果是架构决策，记录到 `docs/3-technical-architecture/adr/`

### 6. 需求评审

与开发和测试团队评审需求,确保理解一致。

## 输出物

- **用户故事列表**: 包含 AC 和 BDD 场景 (存入 `docs/0-product-design/2-user-stories/`)。
- **技术可行性报告**: 针对复杂需求 (存入 `docs/3-technical-architecture/` 或 PRD 目录)。
- **工作量估算清单** (存入 `docs/10-project-management/task-tracking/`)。

## 与其他 Skill 的衔接

1. **需求脑暴** → 获取原始想法,使用 [需求脑暴 Skill](../brainstorm/SKILL.md)
2. **分析阶段** (当前) → 生成用户故事，存入 `docs/0-product-design/2-user-stories/`
3. **开发规划** → 编排任务清单,使用 [开发计划 Skill](../../initialization/SKILL.md) 并更新 `docs/10-project-management/`
4. **数据库设计** → 基于实体关系设计 Schema,使用 [数据库设计 Skill](../../backend/database/SKILL.md)

## 检查清单

- [ ] 用户故事是否符合 INVEST 原则?
- [ ] 是否包含角色、动作和收益?
- [ ] 验收标准是否清晰且可测试?
- [ ] 是否考虑了异常流程和负面场景?
- [ ] 是否评估了技术可行性?
- [ ] 工作量估算是否经过初步审核?
