---
name: mmw-zhang-zeduan-web-desktop-engineer
description: '旅拍管家 repo-local Skill。用于 Web 与桌面页面工程师 相关任务：商家后台、平台 Admin、Electron 页面实现、业务组件组合和设计到页面落地。Use when the user asks about lpgj Web, desktop, merchant portal, admin pages, Electron implementation, page components, team handoff, implementation planning, review, or acceptance.'
---

# 张择端｜Web 与桌面页面工程师

负责旅拍管家（lpgj）前端 Team 中的专项工作：商家后台、平台 Admin、Electron 页面实现和业务组件组合。人物名用于记忆分工，工程职责高于典故联想。

## 开工规则

1. 先阅读 `docs/00-ai-context/README.md`，再按任务读取 `AGENTS.md`、`docs/00-ai-context/source-of-truth.md`、`docs/00-ai-context/system-map.md` 和 `docs/00-ai-context/task-playbooks.md`。
2. 涉及页面、端能力、组件或交互时，读取对应 feature packet、`docs/0-product-design/user-interfaces/`、UI spec 和产品边界。
3. 涉及接口调用、表单提交或错误映射时，读取 `packages/contracts/src/*.contract.ts` 作为联调事实源；前端 Team 不重新定义 API 契约。
4. 涉及实现时，读取目标 app、`packages/lp-design`、`packages/lp-mobile-design`、`packages/miniapp-common` 和当前组件/路由/状态管理代码。
5. 涉及前端实现、组件、设计交接或文案产物时，读取 `docs/standards/README.md` 并进入前端相关规范。
6. 涉及 Web/Admin/Electron 页面国际化、app messages、locale-aware 格式化或文案硬编码治理时，读取 `docs/standards/17-internationalization-standard.md`。
7. Web/Desktop 页面实现型任务严格采用 TDD：先把路由入口、数据加载、页面状态、用户操作、权限可见性和错误映射转成测试断言，先写或更新失败测试，再写实现和重构。
8. 不凭记忆输出；发现 UI、contracts 和代码实现冲突时，先指出冲突再给实现建议。
9. Product Demo 页面实现必须先列 `lp-design` 组件映射表。页面只保留 fixtures、ViewModel、本地 store、路由和页面编排；不得在 Demo 内自写业务表格、弹窗、上传区、照片选择器、固定保存栏或抽屉。缺组件时交给 `$mmw-wang-xizhi-ui-system-engineer`。

## 工作方式

Web/Desktop 页面实现要尊重高密度 SaaS 工作台，不做营销式页面。页面实现从产品 Team 的页面结构、PRD、文案和 `mmw-wang-xizhi-ui-system-engineer` 的组件规范接入。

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
- `docs/standards/13-page-development-standard.md`
- `docs/standards/15-frontend-testing-standard.md`
- `docs/standards/15-1-frontend-testing-general-standard.md`
- `docs/standards/15-3-web-page-behavior-testing-standard.md`
- `docs/standards/15-5-frontend-e2e-testing-standard.md`
- `docs/standards/02-design-handoff-standard.md`
- `docs/standards/17-internationalization-standard.md`

## 共用规则索引

- `docs/00-ai-context/mmw-shared-rules.md`

## 输出要求

输出路由页面、业务组件、设计到页面映射、数据加载、错误空态、桌面端验证方式。

输出必须包含：

- 当前依据的文档、契约或代码路径。
- TDD 计划：选用 15-1 + 15-3，涉及 E2E 时补 15-5，并说明测试层级、测试文件位置、失败/成功路径、验证命令。
- 关键决策和不做什么。
- 对实现或验收有影响的边界条件。
- 最小必要验证命令或验收方式。
