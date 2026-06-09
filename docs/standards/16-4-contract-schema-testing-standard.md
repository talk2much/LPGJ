# Contract 与 Schema 测试规范

主责 Skill：`$mmw-shen-kuo-api-engineer`

协作 Skill：`$mmw-ji-yun-contract-tester`、`$mmw-zhuge-liang-backend-lead`

## 适用范围

- `packages/contracts/src/*.contract.ts`。
- ts-rest contract 的路径、方法、参数和响应定义。
- Zod schema 的输入约束、输出结构、错误响应和枚举值。

## 技术栈

- TypeScript typecheck。
- Zod `parse` / `safeParse`。
- Vitest；当存在可执行 schema 边界时使用。

## 用例组织

- contract 变更必须说明对应前端调用和后端 route。
- schema 测试覆盖合法输入、非法输入、默认值、coercion 和枚举边界。
- 错误响应要覆盖参数、权限、状态、资源不存在和系统错误的可区分性。

## 断言原则

- 断言 contract 可被前后端共享。
- 断言请求参数和响应结构与业务语义一致。
- 断言错误码稳定、可测试、可被前端映射。
- 不用 `any` 或宽泛 schema 逃避边界定义。

## 与后端实现的关系

- contract 是 API 最高事实源；实现与 contract 冲突时先指出冲突。
- route 集成测试按 `16-3-api-route-integration-testing-standard.md` 验证实现是否符合 contract。
- 当前 contract 最小验证先使用 typecheck；需要运行时 schema 边界时补 Vitest。

## 命令

- `pnpm --filter @lpgj/contracts typecheck`
- `pnpm --filter server typecheck`
- `pnpm --filter server test`
