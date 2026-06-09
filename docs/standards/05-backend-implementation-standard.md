# 后端实现规范

主责 Skill：`$mmw-zhuge-liang-backend-lead`

协作 Skill：`$mmw-liu-hui-database-architect`、`$mmw-shen-kuo-api-engineer`、`$mmw-han-fei-permission-engineer`、`$mmw-li-bing-domain-state-engineer`

## 先读什么

- 对应 feature packet。
- `docs/2-domain-model/`
- `docs/3-technical-architecture/`
- `packages/contracts/src/*.contract.ts`
- `apps/server` 当前代码。
- 与本次变更相关的后端测试、契约测试或集成测试。
- `docs/standards/16-backend-testing-standard.md`

## 开发范式：TDD

后端 Team 的实现型任务默认采用 TDD。具体测试类型、文件组织、断言边界和验证命令必须按 `docs/standards/16-backend-testing-standard.md` 选择 16-x 子规范。

1. Red：先把领域规则、API 契约、权限、状态机、错误码和数据一致性要求转成测试断言，并先写或更新会失败的测试。
2. Green：只写足够让测试通过的后端实现，保持 contract、service、domain、infrastructure 分层清楚。
3. Refactor：在测试保护下整理重复逻辑、命名和边界，不改变已验证行为。

适用范围：

- 新增或修改 API、service、domain 状态流、权限校验、数据库写入、外部服务适配时，必须先有测试断言或说明现有测试如何覆盖。
- 纯调研、只读审计或文档裁决可以不新增测试，但输出中必须说明“不需要新增测试”的理由和最小验证方式。
- 无法先写自动化测试时，必须先给出可复核的手动断言、日志断言或契约校验，并说明后续补齐自动化测试的入口。
- 实现计划必须明确选用哪个 16-x 子规范、测试层级、测试文件位置、失败/成功路径和验证命令。

## 分层规则

- contract 定义接口形状。
- service / application 层编排业务用例。
- domain 文档定义业务概念和状态约束。
- infrastructure 层处理数据库、对象存储、消息、外部服务。
- 权限校验在服务端执行，前端可见性只做体验优化。

## 业务逻辑规则

- 先确认领域对象和状态机，再写实现。
- 业务状态转移必须有合法触发条件。
- 写入操作必须考虑幂等、并发和重复提交。
- 外部服务调用要有失败处理和可追踪日志。
- 不把测试 mock 或脚手架页面当生产行为。

## 错误处理

- 错误码要能被前端和测试理解。
- 用户可见错误与内部错误分离。
- 权限错误、资源不存在、状态不允许、参数错误要区分。
- 日志记录必须能定位租户、用户、资源和请求链路，但不能泄露敏感值。

## 交接给前端

必须说明：

- API contract 路径。
- 请求参数和响应结构。
- 错误码。
- 权限和可见性。
- 状态变化。
- 联调和测试建议。

## 验收清单

- 领域规则有来源。
- 实现前已写或更新相关失败测试；若未新增测试，理由清楚。
- 已按 `16-backend-testing-standard.md` 选择测试层级和 16-x 子规范。
- contract 和实现一致。
- 权限在服务端校验。
- 错误码可测试。
- 涉及数据写入时说明一致性和并发策略。
