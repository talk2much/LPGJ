# 后端测试通用准则

主责 Skill：`$mmw-zhuge-liang-backend-lead`

## 严格 TDD

后端实现型任务必须先写或更新失败测试，再写实现，最后重构和验证。

1. Red：把业务规则、contract、权限、状态流、错误码和数据一致性要求转成会失败的断言。
2. Green：只写让测试通过的最小实现，不扩展未被断言覆盖的行为。
3. Refactor：在测试保持通过时整理 service、domain、route、repository 和 adapter 边界。
4. Verify：运行目标层级的最小验证命令，并说明测试文件、断言范围和结果。

无法自动化时，先写清手动断言、日志断言、契约校验或补测入口，不能直接跳过 Red 阶段。

## 好用例标准

- 用例名称表达业务行为，例如“跨租户用户不能读取其他商家的订单”。
- 一个用例验证一个业务意图；成功、失败和边界路径拆开。
- 优先断言公开行为：返回值、HTTP 状态码、响应体、错误码、数据库可见结果、日志字段和状态变化。
- 不断言私有方法、内部调用次数或实现顺序，除非它们是公开 adapter 契约。
- 异步行为使用条件等待、轮询 helper 或可控时钟，不使用固定 sleep。

## Fixture 与测试数据

- 测试数据必须隔离租户、角色、资源 ID 和状态初始值。
- fixture 只表达必要前置条件，不复制完整生产对象。
- 跨用例共享状态必须在 `beforeEach` 或 `afterEach` 清理。
- 需要数据库写入时，优先使用隔离测试数据源；当前无法隔离时，必须说明跳过原因和补测入口。

## Mock 与 Helper

- mock 只放在系统边界：外部服务、时间、随机数、消息、对象存储、支付、通知和不可控基础设施。
- 不 mock 被测业务规则本身。
- helper 只封装启动、fixture、认证上下文、清理和重复操作，不把业务断言藏进 helper。
- 错误码、权限和状态断言必须留在测试用例中。

## 目录与命名

- 优先沿用目标模块现有测试目录和命名。
- route 集成测试可放在 `apps/server/tests/**/*.test.ts`。
- 与源码同目录的单元测试可使用 `*.test.ts`。
- 新测试文件名应体现被测对象，例如 `order-state.test.ts`、`tenant-permission.test.ts`、`merchant.route.test.ts`。

## 禁止事项

- 禁止只断言“不抛错”或 truthy。
- 禁止用快照替代业务断言。
- 禁止依赖测试间执行顺序。
- 禁止让真实不可控第三方服务成为常规测试前置。
- 禁止把前端隐藏按钮当作服务端权限测试。

## 命令

- `pnpm --filter server test`
- `pnpm --filter server typecheck`
- `pnpm --filter @lpgj/contracts typecheck`
- `pnpm test:backend`
