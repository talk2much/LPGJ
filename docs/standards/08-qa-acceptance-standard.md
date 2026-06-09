# QA 验收规范

主责 Skill：`$mmw-bao-zheng-qa-lead`

协作 Skill：`$mmw-di-renjie-acceptance-planner`、`$mmw-ji-yun-contract-tester`、`$mmw-bian-que-regression-diagnostician`、`$mmw-sima-qian-evidence-archivist`

## 先读什么

- PRD 和 feature packet。
- API contract。
- UI spec。
- `docs/6-testing/`
- 实际代码、日志和测试结果。

## 测试计划结构

1. 测试目标。
2. 范围和不测范围。
3. 角色和端。
4. 前置数据。
5. 主路径。
6. 异常路径。
7. 权限路径。
8. 契约一致性。
9. 回归范围。
10. 证据要求。
11. 涉及前端文案或界面格式时，增加国际化与 locale 验收范围。

## 验收用例规则

- 从真实业务入口开始，不只测中间状态。
- 每条用例包含前置条件、步骤、断言、证据、清理方式。
- 权限、状态、错误、空态、重复提交要覆盖。
- 涉及接口时必须核对 contract。
- 涉及 UI 时必须提供截图或可复审证据。

## 组件验收专项

当验收对象是 `packages/lp-design`、`packages/lp-mobile-design` 或跨页面共享组件时，QA Team 必须把组件文档和自动化结果一起纳入结论：

- 组件需求来源：是否存在产品侧组件需求说明、页面说明或设计交接。
- 组件实现文档：是否有组件归属、API/TSDoc、状态模型、文案边界和不内置业务规则说明。
- 行为覆盖：是否覆盖默认渲染、关键状态、事件、禁用/加载/空态/错误态、可访问名称和公开样式契约。
- 覆盖率数据：`lp-design` 必须记录 Statements、Branches、Functions、Lines 四项 coverage。
- 端边界：Web/Admin/Electron 共享组件进入 `lp-design`；原生小程序组件进入 `lp-mobile-design`；页面局部组件不提前上移。
- 残余风险：未覆盖状态、视觉走查缺口、依赖浏览器能力或 Storybook 仅人工走查的范围必须单独列出。

QA Team 不设计组件 API，也不替前端修实现；若组件需求说明缺失，验收结论最高只能是“有条件通过”。若 `lp-design` coverage 四项任一低于 `docs/standards/15-2-web-component-testing-standard.md` 的门禁，结论不得为“通过”。

## 自动化规则

- 优先验证用户可见行为，不依赖实现细节。
- Playwright 优先使用 role、text、label、test id 等稳定 locator。
- 测试之间保持隔离。
- 使用 web-first assertions。
- 不为了通过测试而放宽业务断言。

## 国际化验收专项

当验收对象涉及 Web/Admin/Electron 页面、`lp-design` 组件或多语言支持时，QA Team 必须检查：

- 默认 `zh-CN` 文案是否正常展示。
- 已支持 locale 下，基础组件默认文案、app messages 和日期/金额/数字格式是否一致。
- 缺失 key 是否有 fallback，不得出现空白、`undefined` 或页面崩溃。
- 长文案是否破坏按钮、表格、弹窗、日期选择器和固定操作栏布局。
- 新增可翻译文案是否集中在 messages 或语义 props 中，而不是散落在 JSX。

## Bug 报告结构

- 标题。
- 风险等级。
- 影响范围。
- 复现步骤。
- 实际结果。
- 期望结果。
- 证据。
- 初步归因。
- 回归建议。

## 验收结论

结论只能是：

- 通过。
- 有条件通过。
- 不通过。

必须说明残余风险和未覆盖范围。

## 可借鉴来源

- Playwright 最佳实践：https://playwright.dev/docs/best-practices
- Playwright locators：https://playwright.dev/docs/locators
- `frontend-testing-best-practices`
- `playwright`
