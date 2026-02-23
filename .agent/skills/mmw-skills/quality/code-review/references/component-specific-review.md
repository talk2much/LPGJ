# 特定领域审查要点 (Refined Review Points)

针对 MMW 推荐技术栈 (Fastify, Prisma, React, Taro) 的专项审查。

## 1. 后端 (Fastify + Prisma)

- [ ] **Prisma N+1**: 是否在循环中多次调用数据库? (应使用 `include` 或批量查询)。
- [ ] **事务处理**: 涉及多条数据变更的操作是否包裹在 `$transaction` 中?
- [ ] **Zod 校验**: `@ts-rest` 或接口层是否使用了 Zod Schema 准确定义了请求和响应?
- [ ] **状态码**: 错误返回是否使用了正确的 HTTP 状态码（如：400 请求错, 403 无权限）?

## 2. 前端/小程序 (React + Taro)

- [ ] **性能**: 过大的组件是否进行了拆分? 是否滥用了全局 State?
- [ ] **渲染优化**: 是否在不必要的地方使用了 `useEffect`? 是否可以使用 `useMemo` 或 `React.memo` 优化?
- [ ] **Chakra UI v3**: 是否使用了语义化 Token (如: `color="brand.primary"`) 而不是硬编码 CSS?
- [ ] **小程序适配**: 在 Taro 中是否考虑了各平台的差异性（如: H5 与微信小程序）?
- [ ] **骨架屏/加载状态**: 在异步数据加载时, 是否提供了良好的用户反馈界面?

## 3. API 契约 (@ts-rest)

- [ ] **一致性**: 前后端使用的契约 (Contract) 是否版本一致?
- [ ] **文档化**: 契约中是否包含了必要的 `summary` 和 `description` 以供自动生成文档?

## 4. 数据库设计

- [ ] **索引**: 新增字段如果被用于高频过滤, 是否加了 `@index`?
- [ ] **映射**: Model 是否使用了 `@@map` 映射为蛇形命名的数据库表名?
