# React 组件实施规范

主责 Skill：`$mmw-wang-xizhi-ui-system-engineer`

协作 Skill：`$mmw-lu-ban-frontend-lead`、`$mmw-zhang-zeduan-web-desktop-engineer`、`$mmw-bi-sheng-routing-form-engineer`、`$mmw-guo-shoujing-data-viz-engineer`

## 适用范围

- `packages/lp-design/src/base`、`src/business`、`src/templates` 中的 React 组件。
- Web、Admin、Electron 共享组件。
- 跨页面稳定复用的业务组件。
- 跨页面稳定复用的图表容器、图例、tooltip、指标卡或数据可视化辅助组件。

页面局部组件先留在目标 app 或页面目录；只有跨页面复用稳定、API 清晰、状态和文案完整后，才上移到 `packages/lp-design`。
经营看板和具体图表表达先由 `$mmw-guo-shoujing-data-viz-engineer` 判断图表类型、数据状态和交互；需要沉淀通用组件时，再进入本规范。

## 先读什么

1. `docs/00-ai-context/README.md`。
2. `docs/standards/03-component-development-standard.md`。
3. `docs/3-technical-architecture/design-token-spec.md`。
4. 对应 feature packet、UI spec、设计交接和组件需求说明。
5. `packages/lp-design` 当前同类组件、测试和 Storybook。
6. `docs/standards/15-frontend-testing-standard.md`。
7. `docs/standards/15-1-frontend-testing-general-standard.md`。
8. `docs/standards/15-2-web-component-testing-standard.md`。

## 实施原则

- 组件渲染逻辑保持纯净：相同 props、state、context 应产生相同 UI；不要在 render 阶段修改外部变量、props、state 或 context。
- 用户动作产生的副作用优先放在事件处理器；`useEffect` 只用于同步外部系统，例如网络订阅、浏览器 API、第三方库实例、定时器和全局事件。
- 如果可以从 props 或 state 派生出结果，优先在 render 中计算，不新增同步 state 或 effect。
- Hooks 只在组件或自定义 Hook 顶层调用，不放进循环、条件、嵌套函数或普通工具函数。
- 优先组合和 children，不用深层继承或过度配置；容器组件负责组合，基础组件保持职责单一。
- state 默认就近放置；只在跨组件协作真实需要时上提，不把 hover、临时输入、展开态等短生命周期状态放进全局状态。
- `memo`、`useMemo`、`useCallback` 是性能优化手段，不是默认写法；只有组件频繁以相同输入重渲染且有可感知成本时才使用。
- 组件文件超过 200 行时必须拆分子组件、helper 或类型文件；确实不能拆分时，必须添加 `@component-size-exception` 中文说明。
- 复杂状态分支、模式切换和 discriminated union 渲染优先使用 `ts-pattern`，但简单三元表达式和普通 class variant 映射不强制替换。

## 组件 API

- 每个导出的 React 组件必须有中文 TSDoc 简介，说明组件用途和主要使用场景。
- 导出的 `*Props` 类型中，每个本组件新增字段必须有中文 TSDoc 注释；继承自 React、Radix 或第三方组件的原生 props 不逐字段重写。
- props 使用业务语义命名，不暴露内部 DOM、Radix 实现、CSS selector 或 token 细节。
- 变体使用明确枚举，例如 `variant="destructive"`、`size="sm"`；避免多个 boolean props 组合出隐性状态机。
- 多状态、多模式组件优先使用 discriminated union、variant model 或 state model 建模，不用一组 optional props 表达互斥模式。
- 事件命名表达用户动作，例如 `onSubmit`、`onSelectPhoto`、`onOpenChange`。
- 受控和非受控模式不要混用；确需两者时明确优先级、默认值和变更事件。
- 展示组件不请求业务 API，不读取业务权限，不内置订单状态机、计费规则或租户规则。
- `className` 可作为布局和少量组合扩展入口，但不得成为绕过组件语义 API 的主要方式。
- 图标按钮必须要求调用方提供 `aria-label` 或等价可访问名称。

## 实现侧文档门禁

React 共享组件进入实现或评审前，`mmw-wang-xizhi-ui-system-engineer` 必须确认以下信息齐全：

- 组件归属：`base`、`business`、`templates` 或页面局部组件。
- 产品来源：对应 feature packet、页面说明、设计交接或组件需求说明。
- API 说明：导出组件中文 TSDoc、导出 `*Props` 新增字段中文注释、受控/非受控边界、事件语义。
- 状态模型：Loading、Empty、Error、Disabled、Selected / Active、Readonly 等适用状态和禁用原因。
- 文案来源：通用 fallback 文案和业务页面传入文案的边界。
- 国际化来源：是否使用 `I18nProvider` / `useI18n`，以及 locale-aware 日期、金额、数字格式化边界。
- 测试计划：测试文件位置、Red/Green 范围、用户可观察断言、coverage 命令。

缺少产品来源时，不允许把业务规则写进 `packages/lp-design`；缺少状态或文案时，不允许以可选 props 堆叠绕过；缺少测试计划时，不进入实现。

## 状态与文案

每个可复用 React 组件至少明确：

- Default。
- Loading。
- Empty。
- Error。
- Disabled。
- Selected / Active。
- Readonly。

状态文案由 `$mmw-li-qingzhao-copywriter` 提供或校验。组件内部只承载通用 fallback 文案；业务语境强的空态、错误态和成功反馈由页面传入。

带默认文案的 React 共享组件必须通过 `useI18n()` 读取 fallback 文案；直接由调用方传入 children 的组件不强制绑定翻译 key。日期、金额和数字格式化不得在组件中手写固定语言格式。

## 样式与设计 token

- `packages/tokens/src/tokens.json` 是唯一可编辑 token 源。
- React 组件优先使用 semantic、component 或 domain token，不直接写十六进制颜色。
- 新增视觉语义时，先判断是否应补 token，再实现组件样式。
- Web 组件使用 Tailwind CSS v4 与 CSS variables；共享组件不得维护第二套主题变量。
- dark mode 涉及 surface、text、border、state、focus 时必须成对检查。
- 变体 class、token class 和 data 属性只有在它们是 design system 公开契约时才作为测试断言对象。

## 可访问性

- 优先使用语义 HTML；只有语义元素无法表达时才补 ARIA。
- 表单控件必须有 label 或等价说明。
- 图标按钮、关闭按钮、菜单触发器和上传入口必须有可理解名称。
- 交互组件必须支持键盘操作和可见焦点状态。
- Dialog、Drawer、Popover、Tooltip、Select、Tabs、Combobox 等复杂组件必须对齐 WAI-ARIA APG 的角色、状态和键盘交互。
- 禁用态必须可理解；仅靠 `disabled` 不足以说明原因时，用 tooltip、说明文本或错误提示补充。

## 测试规范

React 组件必须采用 TDD：

1. Red：先写或更新失败测试，把公开组件契约、用户可观察行为和设计系统契约转成断言。
2. Green：只写让测试通过的最小实现。
3. Refactor：在测试保持通过时整理 API、状态、样式、helper 和组合边界。
4. Verify：运行最小必要验证命令并说明结果。

测试文件与组件同目录，例如 `packages/lp-design/src/base/button.test.tsx`。

断言优先级：

- 优先：role、accessible name、label、文本、aria、disabled、焦点状态、事件结果。
- 允许：公开 design system 契约中的 variant class、token class、data 属性。
- 避免：内部 DOM 层级、不可见容器、私有 state、实现函数、无业务含义的大快照。

Radix 或 Portal 组件必须通过真实 trigger 打开，不直接调用内部 render 或私有方法。

## Storybook

- Storybook 用于展示状态、交互和设计走查，不替代自动化测试。
- 基础组件至少提供 Default、主要变体、Disabled、Loading、Error 或 Empty 中适用的状态。
- 复杂组件可接入 a11y addon 做本地走查；CI 门禁仍以项目测试命令为准。

## 验收清单

- 导出组件有中文 TSDoc 简介。
- 导出 `*Props` 的本组件新增字段有中文 TSDoc 注释。
- 已说明组件归属：base、business、templates 或页面局部组件。
- 已说明产品来源和组件需求说明路径。
- API 语义清楚，变体枚举明确。
- TSDoc 和 `*Props` 字段中文注释完整。
- 互斥模式用 discriminated union、variant model 或 state model 表达，未退化成 optional props 堆叠。
- 复杂分支和模式匹配已使用 `ts-pattern`，或能说明只是简单分支。
- 组件文件不超过 200 行，或已拆分子组件、helper 和类型文件。
- 状态、文案和空/错/禁用路径完整。
- 样式消费 `packages/tokens`，未新增裸色和第二套主题。
- 可访问名称、键盘交互和焦点状态达标。
- 已先写或补齐 React 组件测试。
- Storybook 只作为展示和走查补充。
- 已运行最小必要验证命令。

## 最小验证命令

```bash
pnpm --filter @lpgj/lp-design test
```

覆盖率门禁：

```bash
pnpm --filter @lpgj/lp-design coverage
```

React 组件规范检查：

```bash
pnpm check:react-components
```

跨前端集合验证：

```bash
pnpm test:frontend
```

## 外部依据

- React 官方文档：[Keeping Components Pure](https://react.dev/learn/keeping-components-pure)、[useEffect](https://react.dev/reference/react/useEffect)、[memo](https://react.dev/reference/react/memo)。
- Testing Library 官方文档：[Guiding Principles](https://testing-library.com/docs/guiding-principles/)、[About Queries](https://testing-library.com/docs/queries/about/)。
- WAI-ARIA：[Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)。
- Storybook 官方文档：[Accessibility tests](https://storybook.js.org/docs/writing-tests/accessibility-testing)。
- ts-pattern 官方文档：[ts-pattern](https://github.com/gvergnaud/ts-pattern)。
