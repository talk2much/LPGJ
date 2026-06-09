# 领域状态流测试规范

主责 Skill：`$mmw-li-bing-domain-state-engineer`

协作 Skill：`$mmw-zhuge-liang-backend-lead`、`$mmw-shen-kuo-api-engineer`

## 适用范围

- 业务状态机。
- 领域事件、触发条件、合法转移和非法转移。
- 不可逆动作、取消、终止、重试、并发和幂等。
- 跨端可见状态和后续动作可用性。

## 用例组织

- 先列状态、事件、触发角色和不变量，再写测试。
- 合法转移、非法转移、重复触发和边界时间拆成独立用例。
- 跨 API 的流程先用 service/domain 测试锁定状态规则，再补 route 集成测试。

## 断言原则

- 断言转移前状态、触发事件、转移后状态和副作用。
- 非法转移必须断言错误码、状态不变和无副作用。
- 不可逆动作必须覆盖重复请求和回退请求。
- 并发或重复提交要断言最终状态和幂等结果。

## 与其他规范的关系

- 涉及权限的状态动作按 `16-5-permission-tenant-testing-standard.md` 补准入和越权测试。
- 涉及 API 的状态动作按 `16-3-api-route-integration-testing-standard.md` 补 HTTP 可见行为。
- 涉及数据库一致性的状态动作按 `16-7-database-repository-migration-testing-standard.md` 补事务和约束测试。

## 命令

- `pnpm --filter server test`
- `pnpm --filter server typecheck`
