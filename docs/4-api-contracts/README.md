# 4. API 契约设计指南 (API Contracts)

本项目实践 **契约驱动开发 (Contract-First Development)**，所有的前后端交互必须在 `packages/contracts` 中利用 `@ts-rest/core` 和 `zod` 预先定义好静态类型和运行时校验 Schema，这被视为单一事实来源。

## 契约定义规范

1. **强类型参数和响应体**：所有 `body`, `query` 和 `responses` 必须使用 `zod` 声明，且要保证尽可能细致的校验（如 `.min()` `.max()` `.email()` 等）。
2. **规范 URL 结构**：遵循 RESTful 标准，一般形式为 `/api/v1/{module}/{resource}/*`。
3. **状态码映射**：每个可能出现的分支状态都必须体现在 `responses` 里。例如 200/201 成功， 401 认证失败，404 资源受限，400 参数校验错误等。

## 使用指引

- **契约包位置**: `packages/contracts/src/*.contract.ts`
- **契约合并导出**: `packages/contracts/src/index.ts`
- **构建依赖库**: 一旦你修改了契约，请务必执行 `pnpm --filter @lpgj/contracts build` 编译，保证所有类型定义 `dist/index.d.ts` 得到更新。

### 后端 API 集成 (Apps/Server)

后端需使用 `@ts-rest/fastify` 获取该强类型定义。

- API 的处理函数只在 `s.router(contract.yourContract, { ... })` 中注册，Controller 层面将强制保证你实现了在响应里约定的字段。

### 客户端消费 (Web / Desktop / Miniapp)

各前端应用建议采用 `@ts-rest/react-query` 或者原生封装后的 `@ts-rest/core` Fetch Client。你将获得零配置的 API 入参提示及完整的类型推导流，大幅度降低由于接口字段调整引发的 UI 崩溃问题。
