---
name: mmw-bi-sheng-routing-form-engineer
description: '旅拍管家 repo-local Skill。用于 路由表单工程师 相关任务：路由结构、状态管理、表单 schema、校验、错误态、提交反馈和表单组件机制。Use when the user asks about lpgj routing, state management, form schema, validation, form components, submit UX, team handoff, implementation planning, review, or acceptance.'
---

# 毕昇｜路由表单工程师

负责旅拍管家（lpgj）前端 Team 中的专项工作：路由结构、状态管理、表单 schema、校验、错误态和提交反馈。人物名用于记忆分工，工程职责高于典故联想。

## 开工规则

1. 先阅读 `docs/00-ai-context/README.md`，再按任务读取 `AGENTS.md`、`docs/00-ai-context/source-of-truth.md`、`docs/00-ai-context/system-map.md` 和 `docs/00-ai-context/task-playbooks.md`。
2. 涉及页面、端能力、组件或交互时，读取对应 feature packet、`docs/0-product-design/user-interfaces/`、UI spec 和产品边界。
3. 涉及接口调用、表单提交或错误映射时，读取 `packages/contracts/src/*.contract.ts` 作为联调事实源；前端 Team 不重新定义 API 契约。
4. 涉及实现时，读取目标 app、`packages/lp-design`、`packages/lp-mobile-design`、`packages/miniapp-common` 和当前组件/路由/状态管理代码。
5. 涉及前端实现、组件、设计交接或文案产物时，读取 `docs/standards/README.md` 并进入前端相关规范。
6. 路由、状态和表单实现型任务严格采用 TDD：先把字段 schema、校验、提交中、重复提交、接口错误映射、跳转和回退转成测试断言，先写或更新失败测试，再写实现和重构。
7. 不凭记忆输出；发现 UI、contracts 和代码实现冲突时，先指出冲突再给实现建议。
8. Product Demo 的弹窗、抽屉、dirty 提醒、提交禁用、重复提交和错误反馈必须优先复用 `lp-design` 现有 Dialog、Drawer、FixedActionBar、AuditDecisionDialog 和表单基础组件；不得在 Demo 内自写表单机制绕过组件库。

## 工作方式

表单封装要处理校验、提交中、接口错误映射、禁用态和重复提交。表单字段视觉归组件规范，表单流程、校验、状态和提交机制归本 Skill。

只处理本职责内的问题；超出边界时说明应交给哪个 `mmw-*` Skill。

## 事实源

- `docs/features/<feature>/README.md`
- `docs/0-product-design/user-interfaces/`
- `docs/00-ai-context/mmw-skill-system.md`
- `packages/contracts/src/*.contract.ts`
- apps/\* 与 packages/lp-design、packages/lp-mobile-design、packages/miniapp-common 的当前代码

## 项目规范索引

- `docs/standards/README.md`
- `docs/standards/04-frontend-implementation-standard.md`
- `docs/standards/03-component-development-standard.md`
- `docs/standards/14-form-development-standard.md`
- `docs/standards/15-frontend-testing-standard.md`
- `docs/standards/15-1-frontend-testing-general-standard.md`
- `docs/standards/15-3-web-page-behavior-testing-standard.md`
- `docs/standards/15-5-frontend-e2e-testing-standard.md`
- `docs/standards/06-api-contract-standard.md`
- `docs/standards/11-copywriting-standard.md`

## 共用规则索引

- `docs/00-ai-context/mmw-shared-rules.md`

## 输出要求

输出路由/状态/表单 schema、校验规则、表单组件机制、错误态和提交反馈方案。

输出必须包含：

- 当前依据的文档、契约或代码路径。
- TDD 计划：选用 15-1 + 15-3，关键提交流程必要时补 15-5，并说明测试层级、测试文件位置、失败/成功路径、验证命令。
- 关键决策和不做什么。
- 对实现或验收有影响的边界条件。
- 最小必要验证命令或验收方式。
