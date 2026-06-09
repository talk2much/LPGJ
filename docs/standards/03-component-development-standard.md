# 组件开发规范

主责 Skill：`$mmw-wang-xizhi-ui-system-engineer`

协作 Skill：`$mmw-lu-ban-frontend-lead`、`$mmw-zhang-zeduan-web-desktop-engineer`、`$mmw-cai-lun-miniapp-engineer`、`$mmw-bi-sheng-routing-form-engineer`

## 先读什么

- `docs/00-ai-context/mmw-skill-system.md`
- `docs/3-technical-architecture/design-token-spec.md`
- `docs/0-product-design/lp-design-facts/`
- 对应 UI spec 和组件需求说明
- `packages/lp-design`、`packages/lp-mobile-design` 当前代码
- `docs/standards/15-frontend-testing-standard.md`
- React 组件实施细则读 `docs/standards/03-1-react-component-development-standard.md`
- Web 组件测试细则读 `docs/standards/15-2-web-component-testing-standard.md`；小程序组件测试细则读 `docs/standards/15-4-miniapp-component-testing-standard.md`

## 开发范式：严格 TDD

组件实现必须先写或更新组件测试，再写实现。

- Web 组件优先覆盖渲染结构、ARIA/可访问名称、键盘交互、disabled/loading/empty/error/selected/readonly 状态、事件回调和样式变体。
- 原生小程序组件优先通过组件实例行为测试覆盖 properties 默认值、data 状态、事件触发、防重复交互、slot 渲染和状态切换。
- Storybook 只能作为展示和人工验收补充，不能替代组件测试断言。
- 无法自动化的视觉细节必须先写清截图断言或走查断言，再进入实现。
- 具体技术栈、文件组织和好用例标准先读 `docs/standards/15-frontend-testing-standard.md`，再按端进入 Web 组件或小程序组件测试子规范。

## 组件分类

| 类型         | 归属                                                | 示例                               |
| ------------ | --------------------------------------------------- | ---------------------------------- |
| 基础 UI 组件 | `packages/lp-design` 或 `packages/lp-mobile-design` | Button、Input、Dialog、Badge       |
| 业务通用组件 | 共享包或业务模块                                    | StatusBadge、PhotoGrid、MetricCard |
| 页面局部组件 | 页面目录                                            | 只服务单页的工具条、局部列表       |
| 表单机制组件 | `$mmw-bi-sheng-routing-form-engineer`               | FormField、校验提示、提交状态      |

## 包分层

- Web/Admin/Electron 组件进入 `packages/lp-design/src/base`、`src/business`、`src/templates`。
- 原生微信小程序组件进入 `packages/lp-mobile-design/miniprogram/base`、`miniprogram/business`、`miniprogram/templates`。
- `theme/`、`styles/` 和 token 消费入口保持独立，不塞进组件三层目录。
- 页面局部组件先留在具体 app/page 目录；只有跨页面复用稳定后才上移到 design 包。
- `packages/lp-mobile-design` 不使用 Taro/React/VantUI 作为核心组件底座。

## 组件 API 规范

- props 以业务语义命名，不暴露内部 DOM 或样式细节。
- 变体使用明确枚举，避免多个 boolean props 组合爆炸。
- 事件命名表达用户动作，例如 `onSubmit`、`onSelectPhoto`。
- 受控和非受控模式不要混用；需要两者时明确优先级。
- 不在组件内部请求业务 API；由页面或 hook 注入数据。
- 不把权限、状态机、计费规则写进展示组件。

## 状态规范

每个可复用组件至少明确：

- Default。
- Loading。
- Empty。
- Error。
- Disabled。
- Selected / Active。
- Readonly。

状态文案由 `$mmw-li-qingzhao-copywriter` 提供或校验。

## 可访问性规范

- 优先使用语义 HTML。
- 交互元素必须可键盘访问。
- 图标按钮必须有可理解名称。
- 表单控件必须有 label 或等价说明。
- 焦点状态不能被遮挡。
- 状态变化需要可感知反馈。

## Web 代码质量规范

React 组件实施细则见 `docs/standards/03-1-react-component-development-standard.md`。本节只保留通用底线：

- 遵循 React 官方 hooks 规则。
- effect 只用于同步外部系统，不用来计算可派生状态。
- 优先组合而不是深层继承或过度配置。
- 列表和重组件需要关注重渲染和懒加载。
- 组件文件不承载页面级业务编排。

## 原生小程序代码质量规范

- 使用微信小程序原生 Component、WXML、WXSS 和组件 JSON。
- 属性、事件和 slot 名称保持业务语义，不暴露内部样式实现。
- 组件不直接请求业务 API；由页面注入数据和事件处理。
- 触摸目标、安全区、键盘遮挡和弱网反馈按移动端处理。
- 不把 Web 组件 API 原样搬到小程序组件。

## 验收清单

- 组件职责单一。
- API 可被页面自然使用。
- 状态完整。
- 已先写或补齐组件测试断言。
- 文案完整。
- 可访问性达标。
- 复用范围和不复用范围明确。
- 已说明最小验证方式。

## 可借鉴来源

- `react-best-practices` / `frontend-react-best-practices`：React 性能、hooks、组合模式。
- `frontend-accessibility-best-practices`：语义 HTML、键盘导航、屏幕阅读器支持。
- `ui-doctor`：组件使用、可用性和认知负荷审查。
- React 官方文档：https://react.dev/
- WCAG 2.2：https://www.w3.org/TR/WCAG22/
