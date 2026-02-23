---
name: core-loop
description: 标准开发闭环。一个严谨的循环过程，用于实现功能和修复 bug。在处理复杂任务时，始终使用此流程。
---

# 🔄 核心开发闭环 (Core Development Loop)

## 🎯 目的

用标准化的、科学的软件开发流程取代随机的检查和猜测。这个闭环确保每一个变更都是经过计划、验证和审查的。同时强制推行 **TDD (测试驱动开发)** 和 **E2E (端到端测试)** 验证，并在每个环节标注**可借助的门门瘟 Skill**。

## 🔁 开发周期

```mermaid
graph TD
    Start[开始任务] --> Brainstorm[1. 需求验证与设计]
    Brainstorm --> Plan[2. 任务编排 WBS]
    Plan --> ExecuteBE[3. 后端开发 TDD]
    ExecuteBE --> ExecuteFE[4. 前端开发]
    ExecuteFE --> Verify[5. 最终验证 E2E]
    Verify --> Review[6. 文档与回顾]
    Review -->|通过| Done[完成]
    Review -->|存在问题| Plan
```

## 1. 🧠 需求验证与设计 (Design & Validate)

**目标**：在动手之前先定义规范（Spec）。

- **输入**：
  - 用户需求描述、业务约束、相关文档或现有系统上下文
- **输出**：
  - 需求与验收标准、领域模型/流程草案、接口契约草案、数据模型变更建议、UI 结构草案
- **动作**：
  - **API 契约 (`docs/4-api-contracts`)**：必须先定义 `@ts-rest` Contract，确保前后端对数据结构无歧义。
  - **领域模型 (`docs/2-domain-model`)**：识别核心 Entity 变更。
  - **数据库设计 (`docs/3-technical-architecture`)**：规划 Schema 变更或 Migration。
  - **UI 设计**：确定页面路由和核心交互组件。
- **可借助 Skill**：
  - `requirement-analysis`
  - `feature-brainstorming`
  - `understanding-project-context`
  - `designing-databases`
  - `backend-api-development`
  - `managing-documentation`

## 2. 📝 任务编排 WBS (Dev Planning)

**目标**：将工作分解为原子的、可验证的步骤。

- **输入**：
  - 上一步的需求/设计产物
- **输出**：
  - WBS 任务清单（含验证步骤与依赖顺序）
- **创建 `implementation_plan.md`**：
  - **粒度**：每个任务必须包含一个具体的验证命令。
  - **测试项目**：必须包含 `[DOC]`, `[BE-Unit]`, `[BE-Int]`, `[FE-Web]`, `[FE-E2E]` 标签。
  - **依赖关系**：BE 接口完成（或 Mock）是 FE 的前置条件。
- **可借助 Skill**：
  - `dev-planning`

## 3. ⚙️ 后端执行循环 (Backend TDD Loop)

**目标**：通过测试保护业务逻辑。**严禁在无测试的情况下编写业务代码**。

- **输入**：
  - WBS 中的后端任务、契约与数据模型变更建议
- **输出**：
  - 后端实现代码、通过的单元/集成测试、必要的契约/模型更新
- **步骤**：
  1. **RED**：编写 `*.test.ts` (单元) 或 `*.api.test.ts` (集成) 并运行至失败。
  2. **GREEN**：实现代码以通过测试。
  3. **REFACTOR**：重构并保持测试通过。
  4. **验证命令**：`cd apps/server && npx vitest run [path/to/test]`
- **可借助 Skill**：
  - `backend-api-development`
  - `designing-databases`
  - `performance`
  - `security`
  - `systematic-debugging` / `troubleshooting`

## 4. 🎨 前端执行循环 (Frontend Implementation)

**目标**：构建可交互且符合设计的 UI。

- **输入**：
  - WBS 中的前端任务、API 契约、设计/交互草案
- **输出**：
  - 前端组件/页面实现、必要的 UI 交互说明与验证结果
- **步骤**：
  1. **Component**：基于 Chakra UI v3 构建原子组件，确保 Test ID 已添加。
  2. **Page**：组合组件，注入 tsr hooks 进行数据联动。
  3. **Verification**：手动检查或单元测试组件逻辑。
- **可借助 Skill**：
  - `web-component-development` / `web-page-development`
  - `miniapp-component-development` / `miniapp-page-development`
  - `ui-refinement`
  - `react-best-practices`

## 5. ✅ 最终验证 (Final E2E Verification)

**目标**：确保用户旅程通畅，防止回归。

- **输入**：
  - 前后端实现与测试通过结果
- **输出**：
  - E2E 通过结果与问题清单（若有）
- **必须动作**：
  - **E2E 测试**：交付前必须运行相关的 Playwright 测试。
  - **测试范围**：覆盖 Happy Path 和核心异常路径。
  - **命令**：`cd apps/web && npx playwright test [path/to/e2e]`
- **可借助 Skill**：
  - `performing-e2e-testing`
  - `systematic-debugging` / `troubleshooting`

## 6. 🧐 文档与回顾 (Review & Docs)

**目标**：在交付给用户之前进行最后的清理和状态同步。

- **输入**：
  - 验证结果、关键变更摘要、待交付清单
- **输出**：
  - 更新后的文档记录、进度状态同步、可交付摘要
- **检查清单**：
  - [ ] **更新 PROGRESS.md**：记录交付摘要和测试通过情况（Unit/Int/E2E）。
  - [ ] **生成 Walkthrough**：在 `docs/10-project-management/walkthrough` 记录实现细节。
  - [ ] **同步任务状态**：更新 `docs/10-project-management/dev-plans` 中的勾选框。
  - [ ] **清理代码**：移除调试日志、未使用的导入。
- **可借助 Skill**：
  - `managing-documentation`
  - `doc-consistency`
  - `feature-review` / `code-review`

---

## 🚨 核心准则

1. **绝对不要跳过验证**：编写代码而不运行测试仅仅是猜测。
2. **测试先行**：后端逻辑必须先有测试用例，再有实现代码。
3. **E2E 是交付的底线**：UI 变更必须配套或运行 E2E 测试验证闭环。
