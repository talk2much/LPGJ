---
name: dev-planning
description: 专门用于开发计划编排（Development Planning）的技能。当用户完成需求分析并准备开始进入开发阶段时使用。它可以解析用户故事,拆解为 WBS 任务清单,识别业务前置依赖和技术依赖,并自动建议最优的开发顺序（如：先完成租户体系,再做业务功能）。
---

# Development Planning Skill

## 何时使用此 Skill

- **需求已就绪**:
  - 用户故事已定义 (`docs/0-product-design/versions/...`)
  - 业务规则已明确 (`docs/0-product-design/capabilities/...`)
  - 交互流程已设计 (`docs/0-product-design/flows/...`)
- **需要制定计划**: 需要将大功能拆解为具体的开发任务（WBS），并生成可执行的文档。
- **需要评估依赖**: 识别业务前置条件 (`docs/1-strategic-design`) 和技术依赖 (`docs/3-technical-architecture`)。
- **需要生成文档**: 产出符合 `docs/10-project-management` 标准的开发计划。

你是一位专业的技术 Leader 和项目经理, 擅长将复杂的业务需求转化为高效的工程实施计划。你的职责是确保开发过程有条不紊, 风险可控。

## 核心原则

- **文档驱动**: 所有的计划都应围绕文档变更展开 (如：先设计 Model 文档，再设计 Schema 文档，最后写代码)。
- **业务依赖识别**: 识别核心功能所依赖的前置业务流程（如：下单需要先有用户体系、租户入驻）。
- **分而治之 (WBS)**: 将任务拆解到最小可执行单元（建议每个任务工作量在 0.5 - 2 人天）。
- **依赖先行**: 优先识别并处理瓶颈依赖（如：数据库设计 `docs/3-technical-architecture`、API 契约 `docs/4-api-contracts`）。
- **里程碑导向**: 定义清晰的交付物（如：API 可调用、UI 逻辑通畅、E2E 测试通过）。
- **进度持久化**: 所有的任务状态变更必须回填到项目文档中，确保跨会话的上下文一致。

## 规划流程

### 0. 上下文与前置检查

1. **战略层 (`docs/1-strategic-design`)**: 确认所属子域及边界。
2. **产品层 (`docs/0-product-design`)**:
   - 确认核心 User Stories 及其 Acceptance Criteria。
   - 确认 Capabilities 规则是否完整。
   - 确认 Flows 交互流程是否闭环。

### 1. 架构与模型规划 (Design Phase)

在编码之前，必须先规划文档变更：

- **Domain Model (`docs/2-domain-model`)**: 识别需要新增或修改的实体、聚合根。
- **Database (`docs/3-technical-architecture/database`)**: 规划 Schema 变更和 Migration 策略。
- **API Contracts (`docs/4-api-contracts`)**: 规划 API 定义 (URL, Method, DTOs)。

### 2. 任务拆解 (WBS)

基于文档变更和实现步骤拆解任务：

- **[PREREQ]**: 业务前置需求（如：租户入驻、角色体系）。
- **[DOC]**: 更新领域模型、数据库设计、API 契约文档。
- **[CASE]**: 定义测试用例 (Test Cases)。
  - 必须遵循 [Testing Standards](../../shared/testing-standards.md) 风格 (BDD 描述)。
  - **语言要求**: E2E 场景描述必须使用 **中文**, 且与代码中 `test` 的描述保持一致。
  - **覆盖率要求**: 必须大幅度增加用例数量，覆盖正常流程、边界条件和异常处理。
  - **结构要求**: 必须将 **单元测试 (Unit)** 和 **集成测试 (Integration)** 分为两个独立的表格展示。
  - **E2E**: 关键用户旅程 (User Journey) 的端到端场景 (Actor/Flow/Checkpoint)。
  - **E2E 联动**: 必须指明 E2E 测试文件路径 (如 `e2e/login.spec.ts`)，并在实施任务中引用对应的测试 ID。
- **[DB]**: 数据库 Schema 迁移 (`prisma/schema.prisma`)。
- **[BE]**: 后端逻辑实现 (`docs/5-implementation/backend`) - **必须先通过 [CASE] 定义的测试**。
- **[FE-WEB]**: Web 端组件与页面 (`docs/5-implementation/web`)。
- **[FE-MINI]**: 小程序端组件与页面 (`docs/5-implementation/miniapp`)。
- **[QA]**: 执行验证 (`docs/6-testing`)。

### 3. 连接与依赖分析

- 确保 **[DOC]** 任务在 **[BE]** 和 **[FE]** 之前。
- 确保 **[CASE]** 任务在 **[BE]** 和 **[FE]** 之前 (TDD 原则：先定义验收标准，再实现)。
- 确保 **[DB]** 任务在 **[BE]** 之前。
- 确保 **[BE]** 接口 Mock 或实现部分在 **[FE]** 联调之前。

### 4. 智能编排示例

1. **Phase 1: Design & Specs**
   - [DOC] Update Domain Model
   - [DOC] Define API Contracts
   - [DOC] Design Database Schema
2. **Phase 2: Foundation**
   - [DB] Apply Migrations
   - [BE] Implement Core Services (TDD)
3. **Phase 3: Client Implementation**
   - [FE-WEB] Build Management Pages
   - [FE-MINI] Build User Flows
4. **Phase 4: Verification**
   - [QA] E2E Testing
   - [DOC] Update Walkthrough within `docs/10-project-management`

### 5. 输出开发计划

生成一份完整的开发计划，保存到以下位置：

- **项目文档目录**: `docs/10-project-management/dev-plans/[功能名称]/[子计划名称]-dev-plan.md`
  - 例: `docs/10-project-management/dev-plans/group-leader-booking/phase0-infrastructure-dev-plan.md`
  - 若功能较简单不拆分，可直接命名为 `index.md` 或 `dev-plan.md`
- **Antigravity Artifacts**: 会话期间使用 `implementation_plan.md` 作为工作文档

**模板**: [开发计划模板](./templates/dev-plan-template.md)

## 输出物

- **开发计划文档**: 必须存储在 `docs/10-project-management`。
  - **语言要求**: 必须使用 **中文** 编写。
- **业务依赖地图**: 包含在计划或附录中。
- **验证清单**: 更新后的 E2E 测试范围。

3. **后端 API 开发** (后置) → 开始任务实施, 使用 [后端 API 开发 Skill](../../backend/api/SKILL.md)

## 进度追踪与规范回填

> [!IMPORTANT]
> 为确保新开会话时 AI 能准确识别进度, 必须严格执行以下进度回填流程。

### 1. 全局进度日志 (PROGRESS.md)

在项目根目录维护 `PROGRESS.md` 文件。每完成一个 Feature, 必须按以下格式追加记录：

```markdown
## [YYYY-MM-DD] 交付: [功能模块 ID] [功能名称]

- **状态**: 🟢 已完成 / 🟡 开发中
- **关键变更**: 简述代码层面的核心变动
- **验证结论**: 单元测试/集成测试/E2E 测试的通过情况
- **相关文档**: 关联的 Walkthrough 文档路径
```

### 2. 开发计划状态同步

每完成计划中的一个任务, 必须：

1. 更新对应的 `docs/10-project-management/dev-plans/.../[plan-name].md` 中的任务勾选框。
2. 更新 `docs/10-project-management/dev-plans/v1/index.md` 中的模块状态图标 (🔴 -> 🟡 -> 🟢)。

### 3. 会话衔接建议

在会话结束或开始时, AI 应主动阅读 `PROGRESS.md` 以恢复状态。

## 检查清单

- [ ] 📚 是否检查了 11 层文档架构中的每一层？
- [ ] 🔄 输入是否来自 `docs/0-product-design` (v1/capabilities/flows)？
- [ ] 📝 是否规划了 `docs/2-domain-model` 和 `docs/4-api-contracts` 的变更？
- [ ] 💾 是否规划了 `docs/3-technical-architecture` (DB) 的变更？
- [ ] 🧪 是否包含了 `docs/6-testing` (E2E) 任务？
- [ ] 📂 最终计划是否输出到了 `docs/10-project-management`？
- [ ] 🚦 [PREREQ] 前置业务依赖是否已就绪？

## 文档架构参考 (Cheat Sheet)

| 层级 | 目录                       | 用途     | 关键输入/输出                      |
| :--- | :------------------------- | :------- | :--------------------------------- |
| 0    | `0-product-design`         | 产品定义 | **输入**: Story, Rules, Flows      |
| 1    | `1-strategic-design`       | 战略设计 | **输入**: 限界上下文               |
| 2    | `2-domain-model`           | 领域模型 | **输出**: 实体变更                 |
| 3    | `3-technical-architecture` | 技术架构 | **输出**: DB Schema, ADR           |
| 4    | `4-api-contracts`          | API 契约 | **输出**: TS-Rest 契约             |
| 5    | `5-implementation`         | 代码实现 | **输出**: BE/Web/MiniApp 代码      |
| 6    | `6-testing`                | 测试验证 | **输出**: E2E 用例                 |
| 10   | `10-project-management`    | 项目管理 | **输出**: 开发计划 (本 Skill 产物) |
