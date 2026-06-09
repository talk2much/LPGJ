# 后端测试规范入口

主责 Skill：`$mmw-zhuge-liang-backend-lead`

协作 Skill：`$mmw-shen-kuo-api-engineer`、`$mmw-liu-hui-database-architect`、`$mmw-han-fei-permission-engineer`、`$mmw-li-bing-domain-state-engineer`、`$mmw-ji-yun-contract-tester`

## 先读什么

- 对应 feature packet、PRD、领域模型和状态机。
- `docs/standards/05-backend-implementation-standard.md`。
- `docs/standards/06-api-contract-standard.md`、`07-database-modeling-standard.md`。
- `packages/contracts/src/*.contract.ts`、`apps/server` 当前代码。
- 目标模块现有测试、脚本和运行方式。
- 本入口下对应的 16-x 子规范。

## 按任务选择子规范

| 任务                    | 必读子规范                                               | 适用范围                                                      |
| ----------------------- | -------------------------------------------------------- | ------------------------------------------------------------- |
| 所有后端实现型任务      | `16-1-backend-testing-general-standard.md`               | TDD、断言质量、fixture、mock、测试数据隔离和目录约定          |
| 领域与 service 单元测试 | `16-2-domain-service-unit-testing-standard.md`           | 纯业务规则、错误分支、幂等、边界值                            |
| API route 集成测试      | `16-3-api-route-integration-testing-standard.md`         | Fastify `inject`、route/service 编排、HTTP 状态码、认证上下文 |
| contract 与 schema 测试 | `16-4-contract-schema-testing-standard.md`               | ts-rest contract、Zod schema、请求响应结构、错误码            |
| 权限与租户测试          | `16-5-permission-tenant-testing-standard.md`             | 角色、租户、资源范围、越权、跨租户访问                        |
| 领域状态流测试          | `16-6-domain-state-workflow-testing-standard.md`         | 状态机、合法/非法流转、不可逆动作、重试、并发和不变量         |
| 数据库与迁移测试        | `16-7-database-repository-migration-testing-standard.md` | Prisma/repository、唯一约束、事务、一致性、迁移影响           |
| 外部适配与任务测试      | `16-8-external-adapter-job-testing-standard.md`          | 外部服务适配、异步任务、定时任务、失败重试、日志断言          |

## 测试层级矩阵

| 场景                    | 技术栈                                                 | 入口                                                     |
| ----------------------- | ------------------------------------------------------ | -------------------------------------------------------- |
| domain/service 单元测试 | Vitest、纯函数或最小 mock                              | `16-2-domain-service-unit-testing-standard.md`           |
| API route 集成测试      | Vitest、Fastify `inject`                               | `16-3-api-route-integration-testing-standard.md`         |
| contract/schema 验证    | TypeScript typecheck、Zod parse/safeParse、Vitest      | `16-4-contract-schema-testing-standard.md`               |
| 权限/租户边界           | Vitest、Fastify `inject`、隔离 fixture                 | `16-5-permission-tenant-testing-standard.md`             |
| 状态流与工作流          | Vitest、service/domain 测试、必要时 route 集成测试     | `16-6-domain-state-workflow-testing-standard.md`         |
| 数据库/repository/迁移  | Vitest、Prisma、隔离测试数据；容器化数据库成熟后再升级 | `16-7-database-repository-migration-testing-standard.md` |
| 外部适配/任务           | Vitest、边界 mock、日志/重试断言                       | `16-8-external-adapter-job-testing-standard.md`          |

## 命令矩阵

| 范围                  | 命令                                      |
| --------------------- | ----------------------------------------- |
| 服务端测试            | `pnpm --filter server test`               |
| 服务端类型检查        | `pnpm --filter server typecheck`          |
| API contract 类型检查 | `pnpm --filter @lpgj/contracts typecheck` |
| 后端测试集合          | `pnpm test:backend`                       |

## 使用规则

- 后端 TDD 计划必须写明选用哪个 16-x 子规范、测试层级、测试文件位置、失败/成功路径和验证命令。
- 子规范优先于本入口中的概览描述；本入口只负责分流，不替代具体测试写法。
- 同一任务跨 contract、route、service、权限和数据库时，先用低层级测试锁定规则，再用 route 或 repository 集成测试覆盖跨层协作。
- 无法先写自动化测试时，必须先给出可复核的手动断言、日志断言、契约校验或补测入口，并说明为什么当前不能自动化。
- 本规范不替代 QA Team 的验收计划、测试数据、执行证据或回归结论，只约束后端 Team 的工程测试。
