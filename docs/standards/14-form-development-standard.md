# 表单开发规范

主责 Skill：`$mmw-bi-sheng-routing-form-engineer`

协作 Skill：`$mmw-lu-ban-frontend-lead`、`$mmw-wang-xizhi-ui-system-engineer`、`$mmw-shen-kuo-api-engineer`、`$mmw-li-qingzhao-copywriter`

## 先读什么

- 对应 feature packet、PRD、字段说明和 UI spec。
- `packages/contracts/src/*.contract.ts` 中的请求、响应和错误 schema。
- `packages/lp-form` 中的项目级 TanStack Form 封装和字段组件。
- 目标页面当前表单、状态管理、提交流程和错误处理代码。
- `docs/standards/03-component-development-standard.md` 和 `docs/standards/06-api-contract-standard.md`。
- `docs/standards/15-frontend-testing-standard.md`。
- 表单页面行为测试读 `docs/standards/15-3-web-page-behavior-testing-standard.md`；关键提交流程 E2E 读 `docs/standards/15-5-frontend-e2e-testing-standard.md`。

## 默认技术方案

Web、Admin 和 Electron 页面默认使用 **TanStack Form + Zod + `@lpgj/lp-form`**。

- `packages/lp-form` 承载表单机制：`useLpForm`、字段绑定组件、提交按钮、错误归一化和服务端错误映射。
- `packages/lp-design` 只承载视觉控件：输入框、选择器、复选框、日期选择器、按钮、错误态、空态等。
- 业务 feature 负责从 API contract 派生或显式对齐表单 schema，不允许在公共表单包里复制业务枚举、权限规则、订单状态机或资金规则。
- 服务端错误结构未统一前，feature 显式提供 mapper，再用 `mapServerErrorsToFields` / `normalizeFormError` 做字段级和表单级展示。
- 原生小程序不引入 TanStack Form。小程序后续在 `packages/miniapp-common` 单独沉淀原生 `createMiniappFormState` 和 validation helper。

## 开发范式：严格 TDD

表单实现必须先写或更新表单测试，再写实现。

- 先覆盖字段默认值、必填、格式、范围、单位、禁用条件和字段联动。
- 先覆盖提交中、重复提交防护、成功回调、失败回退和接口错误映射。
- 先覆盖 contract 字段变化对表单 schema 的影响，避免 UI schema 与 API contract 分叉。
- 无法自动化的输入法、键盘遮挡、安全区或真机行为，必须先写清手动断言和补测入口。
- 具体技术栈、文件组织和好用例标准先读 `docs/standards/15-frontend-testing-standard.md`，并覆盖表单校验、提交态、重复提交防护和 API 错误映射。

## 表单拆解

每个表单交付必须明确：

1. 字段 schema、默认值、必填、单位、格式、范围和禁用条件。
2. 字段间联动、可见性、只读态和清空规则。
3. 客户端校验、服务端校验和错误优先级。
4. 提交前确认、提交中、提交成功、提交失败和重复提交防护。
5. 接口错误到字段级或表单级提示的映射。
6. 保存草稿、重置、离开确认和多步骤表单边界。
7. Web 与原生小程序的输入法、键盘、安全区和触摸差异。

## 实现规则

- 表单 schema 不重新定义 API 契约；字段类型和枚举以 contract 为准。
- Web 表单优先使用 `useLpForm` 和 `TextField`、`NumberField`、`TextareaField`、`SelectField`、`CheckboxField`、`DateField`。
- 表单组件视觉归组件规范，校验、提交态和错误映射归本规范。
- 提交按钮使用 `SubmitButton` 或保持同等能力，必须由 `canSubmit`、`isSubmitting`、`isPristine` 驱动禁用和 loading，避免重复请求。
- 必填、单位、范围、格式和禁用原因必须可见。
- 后端业务错误必须被映射到字段级或表单级，不允许只丢到控制台。
- 原生小程序表单使用微信小程序原生输入、事件和校验封装，不使用 Taro 表单抽象。

## 验收清单

- 字段、默认值和校验完整。
- 提交态和重复提交防护完整。
- 接口错误映射完整。
- 成功后的跳转、刷新或局部更新明确。
- Web 与小程序差异已处理。
- 已先写或补齐表单测试断言。
- Web 表单至少覆盖字段元信息、Zod 校验失败、提交态、重复提交、服务端字段错误和未知表单错误。
- 已给出最小验证命令或验收方式。
