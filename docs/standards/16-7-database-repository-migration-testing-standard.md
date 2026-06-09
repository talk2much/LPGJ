# 数据库、Repository 与迁移测试规范

主责 Skill：`$mmw-liu-hui-database-architect`

协作 Skill：`$mmw-zhuge-liang-backend-lead`、`$mmw-li-bing-domain-state-engineer`、`$mmw-han-fei-permission-engineer`

## 适用范围

- Prisma model、repository、查询条件和事务。
- 唯一约束、外键关系、索引语义和分页排序。
- 迁移影响、默认值、回填、兼容期和破坏性变更。
- 数据一致性、租户隔离和审计字段。

## 当前策略

- 先基于当前 `server` Vitest 能力规范测试写法。
- 不强行引入 Testcontainers 或新测试框架。
- 真实数据库集成测试能力成熟后，再把容器化数据库策略升级为强制要求。

## 用例组织

- repository 测试按查询或写入用例命名。
- 迁移相关测试必须说明新增、删除、重命名、默认值、回填和回滚/补救策略。
- 查询路径测试要覆盖筛选、排序、分页、租户范围和唯一约束。

## 断言原则

- 断言数据库可见结果、约束错误、事务回滚和查询范围。
- 写入操作必须断言幂等、重复提交和并发风险中的相关项。
- 迁移不得静默删除字段；破坏性迁移必须升级给人确认。
- 不把 Prisma schema 类型通过编译等同于业务约束已验证。

## 数据隔离

- 测试必须使用隔离数据库、隔离 schema 或明确可清理 fixture。
- 无法安全运行数据库测试时，必须说明跳过原因，并保留最小 typecheck 或 schema review 入口。
- 不允许在常规测试中污染真实开发数据。

## 命令

- `pnpm --filter server test`
- `pnpm --filter server typecheck`
