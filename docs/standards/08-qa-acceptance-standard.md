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

## 验收用例规则

- 从真实业务入口开始，不只测中间状态。
- 每条用例包含前置条件、步骤、断言、证据、清理方式。
- 权限、状态、错误、空态、重复提交要覆盖。
- 涉及接口时必须核对 contract。
- 涉及 UI 时必须提供截图或可复审证据。

## 自动化规则

- 优先验证用户可见行为，不依赖实现细节。
- Playwright 优先使用 role、text、label、test id 等稳定 locator。
- 测试之间保持隔离。
- 使用 web-first assertions。
- 不为了通过测试而放宽业务断言。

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
