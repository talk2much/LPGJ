---
name: backend-api-development
description: 指导基于 TDD、Fastify、Prisma、@ts-rest 和 DDD 分层架构开发后端 API 的专家工具。当用户需要创建或重构后端接口、需要后端开发最佳实践指导时使用此 skill。
---

# 后端接口开发指南

## 何时使用此 skill

- 用户需要创建新的后端 API 接口
- 用户需要重构现有后端接口以符合规范
- 用户询问后端 API 的最佳实践
- 用户需要基于 Fastify + Prisma + @ts-rest 进行开发
- 用户提到接口开发、API 设计、TDD、DDD 等话题

## 技术栈

> 详细技术选型请参阅: [MMW Tech Stack Knowledge](../../tech-stack-knowledge/SKILL.md)

**核心摘要:** Fastify + Prisma + @ts-rest + Zod + TypeScript + Vitest

## 开发核心原则

遵循以下优先级顺序进行接口开发:

1. **测试驱动开发 (TDD)** - 先写测试,后写实现
2. **契约优先 (Contract-First)** - 先定义 @ts-rest Contract,作为单一事实来源
3. **分层架构 (DDD Layers)** - Interface → Application → Domain → Infrastructure
4. **测试性能优化** - 集成测试优先使用 Fastify 的 `app.inject` (内存模拟) 代替真正的 HTTP 请求
5. **规范命称与位置** - 区分单元测试 (`*.test.ts`)、集成测试 (`*.int.test.ts`) 与业务流测试 (`*.flow.test.ts`)
6. **类型安全** - 端到端 TypeScript,使用 Zod 进行运行时验证
7. **模式匹配 (Pattern Matching)** - 使用 `ts-pattern` 组织复杂逻辑,消除 `if/else` 或 `switch` 面条代码

## TDD 开发流程

### 标准 TDD 循环

```mermaid
graph LR
    A[0. 定义测试用例] --> B[1. 编写测试 RED]
    B --> C[2. 实现代码 GREEN]
    C --> D[3. 重构优化 REFACTOR]
    D --> B
```

### 具体开发步骤

#### 阶段 0:定义测试用例并审阅(Design Test Cases)

> [!IMPORTANT]
> 在编写任何代码之前,先定义测试用例作为需求规格,团队审阅后再开始实现。

**创建测试用例清单文档**:

```markdown
# User API 测试用例清单

## POST /api/v1/users - 创建用户

### 正常流程

- [ ] TC001: 使用有效参数创建用户,应返回 201 和用户 ID
- [ ] TC002: 创建用户后应自动设置状态为 ACTIVE
- [ ] TC003: 创建用户应记录审计日志

### 异常流程

- [ ] TC004: email 已存在时应返回 409
- [ ] TC005: 缺少必填字段时应返回 400 并提示具体字段
- [ ] TC006: 未登录时应返回 401
- [ ] TC007: 权限不足时应返回 403

### 边界条件

- [ ] TC008: username 超过 50 字符应返回 400
- [ ] TC009: email 格式不正确应返回 400
```

> [!IMPORTANT]
> **测试用例必须使用中文编写**，包括用例标题、步骤与断言描述。

**审阅要点**:

- ✅ 测试用例是否覆盖所有业务需求?
- ✅ 是否覆盖正常流程 + 异常流程 + 边界条件?
- ✅ 错误码和状态码是否符合 API 契约?
- ✅ 是否考虑权限和数据隔离?

#### 阶段 1:定义契约(Contract)

```typescript
// packages/contracts/src/user.contract.ts
import { initContract } from '@ts-rest/core'
import { z } from 'zod'

const c = initContract()

export const userContract = c.router({
  createUser: {
    method: 'POST',
    path: '/api/v1/users',
    body: z.object({
      username: z.string().min(1).max(50),
      email: z.string().email(),
      password: z.string().min(8),
    }),
    responses: {
      201: z.object({
        userId: z.string(),
        status: z.enum(['ACTIVE', 'INACTIVE']),
      }),
      400: z.object({ message: z.string() }),
      401: z.object({ message: z.string() }),
      409: z.object({ message: z.string() }),
    },
    summary: '创建用户',
  },

  getUser: {
    method: 'GET',
    path: '/api/v1/users/:id',
    pathParams: z.object({
      id: z.string(),
    }),
    responses: {
      200: z.object({
        userId: z.string(),
        username: z.string(),
        email: z.string(),
      }),
      404: z.object({ message: z.string() }),
    },
  },
})
```

#### 阶段 2:编写模块集成测试 (RED)

> [!TIP]
> 模块集成测试应模拟 Controller -> Service -> Repository 的完整链路, 但保持在 Fastify 容器内运行, 使用 `app.inject` 以获得最高性能。

```typescript
// apps/server/src/modules/user/user.int.test.ts
import { FastifyInstance } from 'fastify'
import { beforeAll, describe, expect, it } from 'vitest'

import { buildApp } from '@/app'

describe('POST /api/v1/users', () => {
  let app: FastifyInstance

  beforeAll(async () => {
    app = await buildApp({ logger: false })
    await app.ready()
  })

  it('应该创建用户并返回 201', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/users',
      payload: {
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
      },
    })

    expect(response.statusCode).toBe(201)
    const body = JSON.parse(response.body)
    expect(body).toMatchObject({
      userId: expect.any(String),
      status: 'ACTIVE',
    })
  })

  it('应该在邮箱已存在时返回 409', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/users',
      payload: {
        username: 'testuser',
        email: 'duplicate@example.com',
        password: 'password123',
      },
    })

    expect(response.statusCode).toBe(409)
  })
})
```

#### 阶段 3:编写单元测试(RED)

```typescript
// apps/server/src/modules/user/application/user.service.test.ts
import { describe, expect, it, vi } from 'vitest'

import { UserService } from './user.service'

describe('UserService', () => {
  it('createUser 应该验证邮箱唯一性并创建用户', async () => {
    const mockRepo = {
      findByEmail: vi.fn().mockResolvedValue(null),
      create: vi.fn().mockResolvedValue({ id: 'usr_001' }),
    }
    const service = new UserService(mockRepo)

    const result = await service.createUser({
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123',
    })

    expect(mockRepo.findByEmail).toHaveBeenCalledWith('test@example.com')
    expect(mockRepo.create).toHaveBeenCalled()
    expect(result.id).toBe('usr_001')
  })
})
```

#### 阶段 4:实现代码(GREEN)

按照 DDD 分层实现:

```
apps/server/src/modules/{domain}/
├── interface/                    # 接入层(Interface Layer)
│   └── {domain}.controller.ts   # Controller,处理 HTTP 请求
├── application/                  # 应用层(Application Layer)
│   ├── {domain}.service.ts      # Service,业务逻辑编排
│   ├── {domain}.service.test.ts # 单元测试 (Unit Test)
│   └── dto/                     # 数据传输对象
│       ├── create-{domain}.dto.ts
│       └── update-{domain}.dto.ts
├── domain/                       # 领域层(Domain Layer)
│   ├── {domain}.entity.ts       # 领域实体
│   ├── {domain}.repository.ts   # 仓储接口(抽象)
│   └── value-objects/           # 值对象
│       └── {domain}-status.vo.ts
├── infrastructure/               # 基础设施层(Infrastructure Layer)
│   ├── {domain}.repository.impl.ts  # Prisma 仓储实现
│   └── adapters/                # 外部服务适配器
│       └── email.adapter.ts
├── {domain}.int.test.ts          # 模块集成测试
├── {domain}.flow.test.ts         # 业务流测试 (替代后端 E2E)
└── index.ts                      # 模块导出
```

#### 阶段 5:重构优化(REFACTOR)

- 提取重复逻辑
- 优化性能(索引、缓存)
- 改进可读性

#### 阶段 6:记录验证结果(WALKTHROUGH)

> [!IMPORTANT]
> 完成开发和验证后,必须记录工作成果到 Walkthrough 文档中。

**更新 Walkthrough 文档**:

- 记录实现的功能点和 API 接口
- 记录测试执行结果(单元测试、集成测试通过情况)
- 记录遇到的问题和解决方案
- 附上关键代码片段或测试截图
- 保存到 `docs/10-project-management/walkthrough/`

**Walkthrough 模板**: 参考 [Documentation Skill](../../documentation/SKILL.md) 中的工作记录模板

## 开发检查清单

### 设计阶段(Contract-First)

- [ ] 查阅业务需求文档
- [ ] 查阅 API 契约文档
- [ ] **定义测试用例清单并提交审阅**(TDD 核心)
- [ ] 确保 API 契约文档已在 `docs/4-api-contracts/` 中创建或更新
- [ ] 查阅 `docs/5-implementation/backend/README.md` 了解项目特定规范
- [ ] 在 `packages/contracts` 中定义 @ts-rest Contract
- [ ] 使用 Zod 定义请求/响应 Schema
- [ ] **构建 contracts**: 在提交前执行 `pnpm -C packages/contracts build`，确保契约可正常编译
- [ ] **类型安全检查(typecheck)**: 执行 `pnpm -C packages/contracts typecheck` 或根目录 `pnpm typecheck`，确保端到端类型安全
- [ ] 确认权限与访问控制要求
- [ ] 确认是否需要新增数据库字段(更新 Prisma Schema)

### TDD 实现阶段(先测试后实现)

- [ ] **编写模块集成测试 (int.test.ts)**(覆盖 API 契约与核心逻辑)
- [ ] **编写业务流测试 (flow.test.ts)**(覆盖端到端业务闭环, 使用 `createAuthenticatedUser` 等 Helper)
- [ ] **编写单元测试 (test.ts)**(Service 层复杂逻辑, Mock 外部依赖)
- [ ] **运行测试确认 RED**(测试失败)
- [ ] 实现 Controller(处理 HTTP 请求,调用 Service)
- [ ] 实现 Service(业务逻辑,调用 Repository)
- [ ] 实现 Repository(数据访问,Prisma 封装)
- [ ] **运行测试确认 GREEN**(测试通过)
- [ ] **Server 类型检查(typecheck)**: 执行 `pnpm -C apps/server typecheck` 或根目录 `pnpm typecheck`
- [ ] 重构代码(提取公共逻辑、优化性能)

### 代码质量

- [ ] 单个文件不超过 300 行(超过则拆分)
- [ ] 避免使用 `any` 类型
- [ ] 使用自定义错误类(`NotFoundError`, `ConflictError` 等)
- [ ] 事件处理函数命名遵循 `handle + 动词 + 名词` 格式
- [ ] 添加必要的 JSDoc 注释
- [ ] 测试覆盖率 > 80%

### 安全与权限

- [ ] 实现 JWT 认证(需要登录的接口)
- [ ] 实现 RBAC 权限校验(角色要求)
- [ ] **鉴权作用域**: 必须使用“模块内鉴权 + 细粒度 `checkPermission`”。模块内通过 `fastify.register(async (child) => child.addHook('onRequest', ...))` 限定作用域，避免全局钩子污染其他模块；权限由 Controller 逐接口调用 `checkPermission` 控制。
- [ ] 实现数据隔离(必要时注入隔离字段)
- [ ] 敏感字段脱敏处理
- [ ] 审计日志记录(关键操作)

### 性能优化

- [ ] 添加数据库索引(查询字段)
- [ ] 使用 Redis 缓存热点数据
- [ ] 分页查询(避免全表扫描)
- [ ] N+1 查询优化(使用 Prisma `include`)

### 验收与交付 (DoD)

- [ ] **运行所有测试确认 GREEN**(测试通过)
- [ ] **测试覆盖率达标**: 覆盖率 >= 80%，并通过 `test:coverage` 验证
- [ ] **Server 类型检查(typecheck)**: `pnpm -C apps/server typecheck` 或根目录 `pnpm typecheck`
- [ ] **代码质量自检**: 例如替换所有 `console.log` 为 `LoggerService`
- [ ] **更新开发计划文档**: 勾选已完成任务, 更新所属计划的状态图标 (🔴 -> 🟡 -> 🟢)
- [ ] **同步全局进度记录**: 在项目根目录 `PROGRESS.md` 中追加交付摘要
- [ ] **创建/更新 Walkthrough**: 记录实现详情与验证结果到 `docs/10-project-management/walkthrough/`

## Contract 编写规范

### 基本结构

```typescript
import { initContract } from '@ts-rest/core'
import { z } from 'zod'

const c = initContract()

export const productContract = c.router({
  createProduct: {
    method: 'POST',
    path: '/api/v1/products',
    body: z.object({
      name: z.string().min(1).max(100),
      price: z.number().positive(),
      categoryId: z.string(),
    }),
    responses: {
      201: z.object({
        productId: z.string(),
        status: z.enum(['DRAFT', 'PUBLISHED']),
      }),
      400: z.object({ message: z.string() }),
      401: z.object({ message: z.string() }),
    },
    summary: '创建产品',
  },

  listProducts: {
    method: 'GET',
    path: '/api/v1/products',
    query: z.object({
      page: z.coerce.number().min(1).default(1),
      pageSize: z.coerce.number().min(1).max(100).default(20),
      category: z.string().optional(),
    }),
    responses: {
      200: z.object({
        data: z.array(z.object({ productId: z.string(), name: z.string() })),
        meta: z.object({
          total: z.number(),
          page: z.number(),
          pageSize: z.number(),
        }),
      }),
    },
  },
})
```

### Contract 规范

- ✅ 使用 Zod 定义所有字段
- ✅ 添加字段验证(`min`, `max`, `regex`)
- ✅ 定义所有可能的 HTTP 状态码响应
- ✅ 添加 `summary` 描述接口用途
- ❌ 避免在 Contract 中硬编码业务逻辑

## Controller 编写规范

### 基本结构

```typescript
// product.controller.ts
import { initServer } from '@ts-rest/fastify'

import { ConflictError, NotFoundError } from '@/common/errors'
import { contract } from '@/contracts'

import { ProductService } from '../application/product.service'

export const createProductController = (productService: ProductService) => {
  const s = initServer()

  return s.router(contract.product, {
    createProduct: {
      handler: async ({ body, request }) => {
        try {
          const { userId } = request.user

          const product = await productService.createProduct({
            ...body,
            userId,
          })

          return {
            status: 201,
            body: {
              productId: product.id,
              status: product.status,
            },
          }
        } catch (error) {
          if (error instanceof ConflictError) {
            return { status: 400, body: { message: error.message } }
          }
          throw error
        }
      },
    },

    getProduct: {
      handler: async ({ params }) => {
        try {
          const product = await productService.getProduct(params.id)
          return { status: 200, body: product }
        } catch (error) {
          if (error instanceof NotFoundError) {
            return { status: 404, body: { message: error.message } }
          }
          throw error
        }
      },
    },
  })
}
```

### Controller 规范

- ✅ Controller 只负责 HTTP 层逻辑(参数提取、响应格式化)
- ✅ 所有业务逻辑放在 Service 层
- ✅ 使用自定义错误类,统一映射到 HTTP 状态码
- ✅ 从 `request.user` 获取用户信息
- ❌ 避免在 Controller 中直接调用 Repository
- ❌ 避免在 Controller 中编写复杂逻辑

## Service 编写规范

### 基本结构

```typescript
// product.service.ts
import { ConflictError, NotFoundError } from '@/common/errors'
import { CategoryRepository } from '@/modules/category/domain/category.repository'

import { ProductRepository } from '../domain/product.repository'

export class ProductService {
  constructor(
    private readonly productRepo: ProductRepository,
    private readonly categoryRepo: CategoryRepository,
  ) {}

  async createProduct(input: { name: string; price: number; categoryId: string; userId: string }) {
    // 1. 验证分类存在
    const category = await this.categoryRepo.findById(input.categoryId)
    if (!category) {
      throw new NotFoundError('Category not found')
    }

    // 2. 业务逻辑验证
    if (!category.isActive) {
      throw new ConflictError('Category is inactive')
    }

    // 3. 创建产品
    const product = await this.productRepo.create({
      name: input.name,
      price: input.price,
      categoryId: input.categoryId,
      userId: input.userId,
      status: 'DRAFT',
    })

    return product
  }

  async getProduct(productId: string) {
    const product = await this.productRepo.findById(productId)
    if (!product) {
      throw new NotFoundError('Product not found')
    }
    return product
  }
}
```

### Service 规范

- ✅ Service 负责业务逻辑编排
- ✅ 使用依赖注入(构造函数注入 Repository)
- ✅ 所有数据访问通过 Repository 接口
- ✅ 抛出自定义错误类(`NotFoundError`, `ConflictError`)
- ✅ 跨模块调用通过 Service 接口
- ❌ 避免在 Service 中直接使用 Prisma Client
- ❌ 避免在 Service 中处理 HTTP 相关逻辑

## 模式匹配最佳实践 (ts-pattern)

> [!TIP]
> 在处理复杂的业务逻辑、状态流转或多种错误场景时, 推荐使用 `ts-pattern` 代替多层 `if/else` 或 `switch`。这不仅能提高代码的可读性, 还能确保逻辑覆盖的完备性。

### 1. 处理复杂的结果分支

```typescript
import { P, match } from 'ts-pattern'

async function processOrder(order: Order) {
  return match(order)
    .with({ status: 'PENDING', amount: P.number.gt(1000) }, (o) => {
      // 处理高额待支付订单
      return this.triggerHighValueFlow(o)
    })
    .with({ status: 'PENDING' }, (o) => {
      // 处理普通待支付订单
      return this.triggerNormalFlow(o)
    })
    .with({ status: P.union('COMPLETED', 'SHIPPED') }, (o) => {
      // 已完成或已发货订单不允许再次处理
      throw new ConflictError(ErrorCodes.ORDER_ALREADY_PROCESSED, 'Order already processed')
    })
    .otherwise(() => {
      throw new BadRequestError(ErrorCodes.ORDER_INVALID_STATUS, 'Invalid order status')
    })
}
```

### 2. 在 Controller 中统一处理错误映射

使用模式匹配可以更优雅地将 Service 层抛出的各种领域错误映射为 HTTP 响应, 同时保持代码扁平。

```typescript
// interface/product.controller.ts
export const getProductController = (productService: ProductService) => {
  return s.router(contract.product, {
    getProduct: {
      handler: async ({ params }) => {
        try {
          const product = await productService.getProduct(params.id)
          return { status: 200, body: product }
        } catch (error) {
          return match(error)
            .with(P.instanceOf(NotFoundError), (err) => ({
              status: 404 as const,
              body: { message: err.message, errorCode: err.errorCode },
            }))
            .with(P.instanceOf(ForbiddenError), (err) => ({
              status: 403 as const,
              body: { message: err.message, errorCode: err.errorCode },
            }))
            .otherwise((err) => {
              throw err
            })
        }
      },
    },
  })
}
```

### 3. 为什么使用 ts-pattern?

- **完备性检查**: 当你匹配一个联合类型（Union Type）时, `ts-pattern` 会在编译期提醒你是否漏掉了某种情况（配合 `.exhaustive()`）。
- **深度匹配**: 可以直接匹配嵌套对象的某些字段及其值。
- **类型守卫**: 在匹配分支内, 变量会自动收窄（Narrowing）到对应的具体类型。
- **声明式逻辑**: 将“如何匹配”与“匹配后做什么”分离, 代码意图更清晰。

## Repository 编写规范

### Repository 接口(Domain 层)

```typescript
// domain/product.repository.ts
export interface ProductRepository {
  create(data: CreateProductData): Promise<Product>
  findById(id: string): Promise<Product | null>
  update(id: string, data: Partial<Product>): Promise<Product>
  delete(id: string): Promise<void>
  list(filter: ProductFilter, pagination: Pagination): Promise<PaginatedResult<Product>>
}

export interface CreateProductData {
  name: string
  price: number
  categoryId: string
  userId: string
  status: ProductStatus
}

export interface ProductFilter {
  userId?: string
  status?: ProductStatus
  categoryId?: string
}
```

### Repository 实现(Infrastructure 层)

```typescript
// infrastructure/product.repository.impl.ts
import { PrismaClient } from '@prisma/client'

import { CreateProductData, ProductRepository } from '../domain/product.repository'

export class PrismaProductRepository implements ProductRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async create(data: CreateProductData) {
    return this.prisma.product.create({
      data: {
        name: data.name,
        price: data.price,
        categoryId: data.categoryId,
        userId: data.userId,
        status: data.status,
      },
    })
  }

  async findById(id: string) {
    return this.prisma.product.findUnique({
      where: { id },
      include: {
        category: true,
      },
    })
  }

  async list(filter: ProductFilter, pagination: Pagination) {
    const { page, pageSize } = pagination

    const where = {
      ...(filter.userId && { userId: filter.userId }),
      ...(filter.status && { status: filter.status }),
      ...(filter.categoryId && { categoryId: filter.categoryId }),
    }

    const [total, data] = await Promise.all([
      this.prisma.product.count({ where }),
      this.prisma.product.findMany({
        where,
        skip: (page - 1) * pageSize,
        take: pageSize,
        orderBy: { createdAt: 'desc' },
      }),
    ])

    return {
      data,
      meta: {
        total,
        page,
        pageSize,
        totalPages: Math.ceil(total / pageSize),
      },
    }
  }
}
```

### Repository 规范

- ✅ Repository 接口放在 Domain 层
- ✅ Repository 实现放在 Infrastructure 层
- ✅ 使用依赖倒置(Service 依赖接口,不依赖实现)
- ✅ 封装 Prisma 查询逻辑
- ✅ 根据需要实现数据隔离过滤
- ❌ 避免在 Repository 中编写业务逻辑

---

## 错误码规范

### 错误处理最佳实践

> [!IMPORTANT]
> 所有异常 message **必须使用英文**,通过错误码支持前端国际化 (i18n)。

### 错误码命名规范

**格式**: `{MODULE}_{CATEGORY}_{SPECIFIC}`

**示例**:

- `AUTH_VALIDATION_INVALID_CODE` - 认证模块,验证类别,无效验证码
- `USER_NOT_FOUND` - 用户模块,未找到
- `ORDER_PERMISSION_DENIED` - 订单模块,权限类别,拒绝访问
- `PAYMENT_RATE_LIMIT_EXCEEDED` - 支付模块,频率限制类别,超出限制

### 错误类体系

#### 基础错误类

```typescript
// common/errors/app-error.ts
export class AppError extends Error {
  constructor(
    message: string,
    public readonly statusCode: number,
    public readonly errorCode: string,
    public readonly details?: Record<string, any>,
  ) {
    super(message)
    this.name = this.constructor.name
    Error.captureStackTrace(this, this.constructor)
  }
}
```

#### 常用业务错误类

```typescript
// common/errors/index.ts
export class ValidationError extends AppError {
  constructor(errorCode: string, message: string, details?: Record<string, any>) {
    super(message, 400, errorCode, details)
  }
}

export class UnauthorizedError extends AppError {
  constructor(errorCode: string, message: string) {
    super(message, 401, errorCode)
  }
}

export class ForbiddenError extends AppError {
  constructor(errorCode: string, message: string) {
    super(message, 403, errorCode)
  }
}

export class NotFoundError extends AppError {
  constructor(errorCode: string, message: string) {
    super(message, 404, errorCode)
  }
}

export class ConflictError extends AppError {
  constructor(errorCode: string, message: string) {
    super(message, 409, errorCode)
  }
}

export class TooManyRequestsError extends AppError {
  constructor(errorCode: string, message: string) {
    super(message, 429, errorCode)
  }
}
```

### 错误码枚举定义

```typescript
// common/errors/error-codes.ts
export const ErrorCodes = {
  // Auth 模块
  AUTH_VALIDATION_INVALID_CODE: 'AUTH_VALIDATION_INVALID_CODE',
  AUTH_VALIDATION_CODE_EXPIRED: 'AUTH_VALIDATION_CODE_EXPIRED',
  AUTH_TOKEN_INVALID: 'AUTH_TOKEN_INVALID',
  AUTH_TOKEN_EXPIRED: 'AUTH_TOKEN_EXPIRED',
  AUTH_TOKEN_BLACKLISTED: 'AUTH_TOKEN_BLACKLISTED',
  AUTH_RATE_LIMIT_EXCEEDED: 'AUTH_RATE_LIMIT_EXCEEDED',
  AUTH_USER_NOT_FOUND: 'AUTH_USER_NOT_FOUND',

  // User 模块
  USER_NOT_FOUND: 'USER_NOT_FOUND',
  USER_EMAIL_EXISTS: 'USER_EMAIL_EXISTS',
  USER_PERMISSION_DENIED: 'USER_PERMISSION_DENIED',

  // ... 其他模块
} as const

export type ErrorCode = (typeof ErrorCodes)[keyof typeof ErrorCodes]
```

### 使用示例

```typescript
// application/auth.service.ts
import { UnauthorizedError } from '@/common/errors'
import { ErrorCodes } from '@/common/errors/error-codes'

export class AuthService {
  async loginWithSms(mobile: string, code: string) {
    const isValid = await this.smsService.verifyCode(mobile, code)
    if (!isValid) {
      throw new UnauthorizedError(
        ErrorCodes.AUTH_VALIDATION_INVALID_CODE,
        'Verification code is invalid or expired',
      )
    }
    // ...
  }

  async refreshAccessToken(refreshToken: string) {
    try {
      const payload = this.tokenService.verifyRefreshToken(refreshToken)
      // ...
    } catch (error) {
      throw new UnauthorizedError(ErrorCodes.AUTH_TOKEN_INVALID, 'Invalid or expired refresh token')
    }
  }
}
```

### Controller 错误响应格式

```typescript
// interface/auth.controller.ts
export const createAuthController = (authService: AuthService) => {
  return s.router(authContract, {
    loginWithSms: async ({ body }) => {
      try {
        const result = await authService.loginWithSms(body.mobile, body.code)
        return {
          status: 200,
          body: result,
        }
      } catch (error: any) {
        if (error instanceof UnauthorizedError) {
          return {
            status: error.statusCode,
            body: {
              errorCode: error.errorCode,
              message: error.message,
              details: error.details,
            },
          }
        }
        // 未知错误
        return {
          status: 500,
          body: {
            errorCode: 'INTERNAL_SERVER_ERROR',
            message: 'An unexpected error occurred',
          },
        }
      }
    },
  })
}
```

### 前端 i18n 映射示例

```typescript
// 前端 i18n 字典 (zh-CN)
export const errorMessages = {
  AUTH_VALIDATION_INVALID_CODE: '验证码错误或已过期',
  AUTH_TOKEN_INVALID: 'Token 无效',
  AUTH_RATE_LIMIT_EXCEEDED: '请求过于频繁,请稍后再试',
  USER_NOT_FOUND: '用户不存在',
  // ...
}

// 前端错误处理
const handleError = (error: ApiError) => {
  const message = errorMessages[error.errorCode] || error.message
  toast.error(message)
}
```

---

## 日志规范

### 日志框架选型

**推荐使用 Pino** (高性能、低开销、结构化 JSON 输出)

**安装依赖**:

```bash
pnpm add pino pino-pretty
```

### Logger Service 封装

```typescript
// common/logger/logger.service.ts
import pino from 'pino'

export class LoggerService {
  private logger: pino.Logger

  constructor(moduleName: string) {
    this.logger = pino({
      level: process.env.LOG_LEVEL || 'info',
      formatters: {
        level: (label) => {
          return { level: label.toUpperCase() }
        },
      },
      ...(process.env.NODE_ENV === 'development'
        ? {
            transport: {
              target: 'pino-pretty',
              options: {
                colorize: true,
                translateTime: 'SYS:standard',
                ignore: 'pid,hostname',
              },
            },
          }
        : {}),
    }).child({ module: moduleName })
  }

  debug(message: string, context?: Record<string, any>) {
    this.logger.debug(context, message)
  }

  info(message: string, context?: Record<string, any>) {
    this.logger.info(context, message)
  }

  warn(message: string, context?: Record<string, any>) {
    this.logger.warn(context, message)
  }

  error(message: string, error?: Error, context?: Record<string, any>) {
    this.logger.error(
      {
        ...context,
        error: error ? this.serializeError(error) : undefined,
      },
      message,
    )
  }

  private serializeError(error: Error) {
    return {
      name: error.name,
      message: error.message,
      stack: error.stack,
      ...(error instanceof AppError && {
        statusCode: error.statusCode,
        errorCode: error.errorCode,
      }),
    }
  }
}
```

### 日志级别使用指南

| 级别      | 场景         | 示例                                |
| --------- | ------------ | ----------------------------------- |
| **debug** | 开发调试信息 | 方法入参、中间变量值                |
| **info**  | 正常业务流程 | 用户登录成功、订单创建              |
| **warn**  | 潜在问题预警 | 缓存未命中、降级策略触发            |
| **error** | 错误异常     | 数据库连接失败、第三方 API 调用失败 |

### 使用示例

```typescript
// application/sms.service.ts
import { LoggerService } from '@/common/logger'

export class SmsService {
  private readonly logger = new LoggerService('SmsService')

  async sendSms(mobile: string, code: string): Promise<void> {
    if (this.isTestMode) {
      this.logger.debug('Test mode: Skip sending SMS', { mobile })
      return
    }

    try {
      this.logger.info('Sending SMS verification code', { mobile })

      // 调用第三方 SMS API
      await this.smsProvider.send(mobile, code)

      this.logger.info('SMS sent successfully', { mobile })
    } catch (error) {
      this.logger.error('Failed to send SMS', error as Error, { mobile })
      throw error
    }
  }

  async verifyCode(mobile: string, code: string): Promise<boolean> {
    // 测试模式万能验证码
    if (this.isTestMode && code === this.TEST_BYPASS_CODE) {
      this.logger.debug('Test mode: Bypass code accepted', { mobile, code })
      return true
    }

    const stored = this.codeStore.get(mobile)

    if (!stored) {
      this.logger.warn('Verification code not found', { mobile })
      return false
    }

    // 验证逻辑...
    return stored.code === code
  }
}
```

### 敏感信息脱敏规则

```typescript
// common/logger/sanitizer.ts
export const sanitize = (data: Record<string, any>): Record<string, any> => {
  const sensitiveKeys = ['password', 'token', 'refreshToken', 'secret']

  return Object.entries(data).reduce(
    (acc, [key, value]) => {
      if (sensitiveKeys.includes(key)) {
        acc[key] = '***REDACTED***'
      } else if (key === 'mobile') {
        // 手机号脱敏: 138****5678
        acc[key] = value.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
      } else if (typeof value === 'object' && value !== null) {
        acc[key] = sanitize(value)
      } else {
        acc[key] = value
      }
      return acc
    },
    {} as Record<string, any>,
  )
}

// 使用示例
this.logger.info('User login attempt', sanitize({ mobile, password }))
// 输出: { mobile: '138****5678', password: '***REDACTED***' }
```

### 环境差异化配置

**开发环境** (`NODE_ENV=development`):

- 使用 `pino-pretty` 输出彩色、易读格式
- 日志级别: `debug`
- 输出到 console

**生产环境** (`NODE_ENV=production`):

- 输出标准 JSON 格式
- 日志级别: `info` 或 `warn`
- 输出到文件或日志收集系统 (如 ELK、Loki)

### 日志检查清单

- [ ] 替换所有 `console.log` 为 `LoggerService`
- [ ] 使用正确的日志级别 (debug/info/warn/error)
- [ ] 敏感信息已脱敏 (password、token、手机号等)
- [ ] 包含必要的上下文信息 (userId、tenantId、traceId 等)
- [ ] 生产环境输出 JSON 格式
- [ ] 开发环境使用 pino-pretty

---

## 参考资源

- [Fastify 官方文档](https://www.fastify.io/)
- [Prisma 官方文档](https://www.prisma.io/docs)
- [@ts-rest 官方文档](https://ts-rest.com/)
- [Zod 官方文档](https://zod.dev/)
- [Vitest 官方文档](https://vitest.dev/)

---

**遵循本规范确保:**
✅ 测试驱动开发 | ✅ 契约优先 | ✅ 分层清晰 | ✅ 类型安全 | ✅ 高质量代码
