# API Route 集成测试规范

主责 Skill：`$mmw-zhuge-liang-backend-lead`

协作 Skill：`$mmw-shen-kuo-api-engineer`

## 适用范围

- `apps/server` Fastify route。
- route 到 service 的编排。
- HTTP 方法、路径、path/query/body/header、状态码和错误响应。
- 认证上下文、租户上下文和基础权限拦截。

## 技术栈

- Vitest。
- Fastify `inject`。
- 当前 `apps/server` 的 `buildApp` 或同等 app factory。

## 用例组织

- 测试按 route 或业务资源组织，例如 `merchant.route.test.ts`。
- 每个新增或修改接口至少覆盖成功路径、参数错误、权限错误和状态不允许路径中的相关项。
- route 测试只验证 HTTP 层可见行为和跨层编排，不替代 domain/service 细粒度规则测试。

## 断言原则

- 断言 HTTP status、响应体结构、错误码、必要 header 和资源状态变化。
- 参数校验失败要断言可被前端和测试理解的错误形状。
- 权限失败、资源不存在、状态不允许和参数错误必须区分。
- 不断言 Fastify 内部 hook 顺序，除非该顺序是公开行为的一部分。

## 认证与上下文

- helper 可封装登录、token、tenant 和角色上下文。
- 用例必须显式说明当前角色、租户和目标资源。
- 跨租户和越权场景按 `16-5-permission-tenant-testing-standard.md` 补足。

## 命令

- `pnpm --filter server test`
- `pnpm --filter server typecheck`
