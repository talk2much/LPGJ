# 领域与 Service 单元测试规范

主责 Skill：`$mmw-zhuge-liang-backend-lead`

协作 Skill：`$mmw-li-bing-domain-state-engineer`

## 适用范围

- domain 层纯函数、值对象、状态判断和业务不变量。
- service/application 层中不依赖真实数据库和外部服务的业务规则。
- 金额、时间、数量、状态、幂等键和错误分支。

## 技术栈

- Vitest。
- 最小 mock 或内存 fixture。
- 可控时间、随机数和 ID 生成器。

## 用例组织

- 业务规则按领域对象或 service 命名测试文件。
- 成功、失败、边界值、重复提交和非法输入拆成独立用例。
- 复杂规则先列业务事实源，再写测试断言。

## 断言原则

- 断言返回值、错误码、状态变化、派生字段和不变量。
- 不断言私有方法、内部变量或 helper 调用顺序。
- 输入边界要覆盖空值、最小/最大值、枚举非法值、重复操作和时间边界。
- 幂等逻辑要覆盖首次执行、重复执行和冲突请求。

## Mock 边界

- repository、adapter、时间和 ID 生成可以 mock。
- 被测业务规则不能 mock。
- mock 数据必须保留真实业务字段名和状态值，不用 `foo/bar` 代替领域概念。

## 命令

- `pnpm --filter server test`
- `pnpm --filter server typecheck`
