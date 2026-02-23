# 后端性能优化指南 (Backend Performance Optimization)

针对 Node.js (Fastify) 和数据库 (Prisma) 的高并发优化建议。

## 1. 数据库查询优化 (Prisma)

- **消除 N+1 问题**:
  - ❌ 错误: 在 `map` 循环里异步调用 `prisma.user.findUnique`。
  - ✅ 正确: 使用 `include` 关联查询或通过 `In` 语句批量查询后再手动映射。
- **索引策略**:
  - 对 `where` 子句中高频出现的字段添加 `@index`。
  - 唯一性查询务必使用 `@unique` 字段以提升速度。
- **精简返回字段**: 尽量使用 `select` 只返回业务需要的字段, 减少数据库 I/O 和内存占用。
- **连接池管理**: 根据并发量调整 `PRISMA_CLI_QUERY_ENGINE_TYPE` 和连接池大小。

## 2. 代码执行优化 (Node.js)

- **异步非阻塞**: 确保不阻塞 Event Loop。耗时计算应考虑移至 Worker Threads。
- **JSON 序列化**: Fastify 内置了基于 Schema 的序列化, 务必配合 `@ts-rest` 或 JSON Schema 使用, 速度比 `JSON.stringify` 快 2 倍以上。
- **内存泄漏检查**: 定期使用 `node --inspect` 分析堆栈, 查找未释放的闭包或全局变量。

## 3. 缓存与分流

- **Redis 应用**:
  - 缓存高频读取的热点数据 (如：配置映射表、分类列表)。
  - 设置合理的过期时间 (TTL)。
- **计算结果缓存**: 对于复杂的报表或统计, 建议异步预计算并存入 Key-Value 库。

## 4. 网络与网关

- **Keep-Alive**: 启用持续连接以减少 TCP 握手开销。
- **Payload 限制**: 严格限制请求体大小, 防止恶意大文件冲击内存。
- **压缩**: 开启 Fastify 的 `compress` 插件。

## 5. 常见瓶颈排查指令

- `top / htop`: 观察 CPU 和内存占用。
- `npx autocannon -c 100 -d 10 http://localhost:3000/api`: 快速进行压力测试。
- `prisma.user.findMany({ log: ['query'] })`: 在开发环境打印 SQL 耗时。
