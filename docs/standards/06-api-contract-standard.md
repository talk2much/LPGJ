# API 契约规范

主责 Skill：`$mmw-shen-kuo-api-engineer`

协作 Skill：`$mmw-zhuge-liang-backend-lead`、`$mmw-han-fei-permission-engineer`、`$mmw-ji-yun-contract-tester`

## 最高事实源

`packages/contracts/src/*.contract.ts` 是 API 契约最高优先级。文档和实现与 contract 冲突时，先指出冲突，再以 contract 为准提出修正。

## 先读什么

- 对应 PRD 和 feature packet。
- 领域模型和状态机。
- 当前 contract 源码。
- 前端调用场景。
- 权限规则。

## contract 设计规则

- 一个接口只表达一个清晰用例。
- 路径使用业务资源语义，不暴露实现细节。
- `pathParams`、`query`、`body`、`headers` 明确分层。
- 请求和响应使用 Zod schema 或项目已采用的验证 schema。
- 错误响应要能区分参数、权限、状态、资源和系统错误。
- 需要分页、排序、筛选时明确字段、默认值和边界。
- 不用 `any` 逃避类型定义。

## Zod schema 规则

- schema 放在可复用位置，避免重复定义。
- 字符串、数字、枚举、日期、金额、ID 都要明确约束。
- 输入 coercion 只在确有边界输入需要时使用。
- 复杂业务校验不要全部塞进基础 schema；领域校验由服务层处理。

## 联调说明

每个 contract 变更必须输出：

- 接口用途。
- 请求示例。
- 响应示例。
- 错误码和触发条件。
- 权限要求。
- 前端状态映射。
- 测试断言。

## 验收清单

- contract 可被前后端共享。
- schema 可验证边界输入。
- 错误响应可被前端展示。
- 权限要求明确。
- 契约测试能覆盖成功和失败路径。

## 可借鉴来源

- ts-rest contract 文档：https://ts-rest.com/contract/overview
- Zod 文档：https://zod.dev/
