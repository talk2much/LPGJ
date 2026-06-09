# 组件开发规范

主责 Skill：`$mmw-wang-xizhi-ui-system-engineer`

协作 Skill：`$mmw-lu-ban-frontend-lead`、`$mmw-zhang-zeduan-web-desktop-engineer`、`$mmw-cai-lun-miniapp-engineer`、`$mmw-bi-sheng-routing-form-engineer`、`$mmw-guo-shoujing-data-viz-engineer`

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

| 类型         | 归属                                                                      | 示例                                    |
| ------------ | ------------------------------------------------------------------------- | --------------------------------------- |
| 基础 UI 组件 | `packages/lp-design` 或 `packages/lp-mobile-design`                       | Button、Input、Dialog、Badge            |
| 业务通用组件 | 共享包或业务模块                                                          | StatusBadge、PhotoGrid、MetricCard      |
| 图表辅助组件 | `$mmw-guo-shoujing-data-viz-engineer` 先定表达，再由本 Skill 判断是否上移 | ChartFrame、Legend、Tooltip、MetricCard |
| 页面局部组件 | 页面目录                                                                  | 只服务单页的工具条、局部列表            |
| 表单机制组件 | `$mmw-bi-sheng-routing-form-engineer`                                     | FormField、校验提示、提交状态           |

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

## 组件文档必备项

公共组件或跨页面业务组件进入实现前，必须能追溯到产品侧组件需求说明或等价页面说明。组件文档最少包含：

- 组件业务目标：要解决的用户任务和业务问题。
- 使用场景和复用范围：端归属、页面入口、哪些页面可复用、哪些页面不复用。
- 内容结构：展示字段、信息优先级、必要操作入口。
- 状态清单：Default、Loading、Empty、Error、Disabled、Selected / Active、Readonly 中适用的状态。
- 交互行为：用户动作、反馈、确认、取消、失败后保留什么。
- 文案：标题、按钮、空态、错误态、禁用原因和确认提示。
- 国际化边界：默认 fallback 文案、页面传入文案、locale-aware 日期/金额/数字格式化。
- 视觉规则或 token：设计 token、尺寸、密度、可访问性要求。
- 不应内置的业务规则：API 请求、权限、状态机、计费、租户、订单流转和持久化边界。
- 验收口径：产品验收用例草案、组件测试范围、最小验证命令。

产品 Team 输出的是业务需求，不写 React props；前端 Team 输出的是组件 API 和测试断言，不反向创造业务规则；QA Team 输出的是验收结论和证据，不替代组件实现文档。

## 状态规范

每个可复用组件至少明确：

- Default。
- Loading。
- Empty。
- Error。
- Disabled。
- Selected / Active。
- Readonly。

状态文案由 `$mmw-li-qingzhao-copywriter` 提供或校验。带默认文案的 Web 共享组件必须通过 `packages/lp-design` 的 i18n 能力读取 fallback；业务语境强的文案由页面 messages 传入。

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
- 已有产品侧组件需求说明或等价页面说明。
- 组件文档包含业务目标、使用场景、内容结构、状态、交互、文案、复用范围和不应内置的业务规则。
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
