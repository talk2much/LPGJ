---
title: 后端实现指南
description: 基于 Fastify + Prisma 的后端开发规范和最佳实践
tags: [backend, fastify, prisma, implementation]
version: 1.0.0
last_updated: { { DATE } }
---

# 后端实现指南

本文档描述基于 **Fastify + Prisma** 的后端实现规范。

---

## 项目结构

```
apps/server/
├── prisma/
│   ├── migrations/           # 数据库迁移
│   ├── seed.ts               # 种子数据
│   └── schema.prisma         # Prisma Schema
├── src/
│   ├── application/          # 应用层
│   │   ├── services/         # 应用服务
│   │   │   └── tenant.service.ts
│   │   └── dtos/             # 数据传输对象
│   │       └── tenant.dto.ts
│   ├── domain/               # 领域层
│   │   ├── aggregates/       # 聚合根
│   │   │   └── tenant/
│   │   │       ├── tenant.ts
│   │   │       └── site.ts
│   │   ├── value-objects/    # 值对象
│   │   │   └── address.ts
│   │   ├── events/           # 领域事件
│   │   │   └── tenant-created.event.ts
│   │   └── services/         # 领域服务
│   ├── infrastructure/       # 基础设施层
│   │   ├── persistence/      # 持久化
│   │   │   └── prisma.client.ts
│   │   ├── repositories/     # 仓储实现
│   │   │   └── tenant.repository.ts
│   │   ├── external/         # 外部服务
│   │   │   ├── oss/          # 对象存储
│   │   │   └── sms/          # 短信服务
│   │   └── cache/            # 缓存
│   │       └── redis.client.ts
│   ├── presentation/         # 展现层
│   │   ├── routes/           # 路由
│   │   │   └── tenant.routes.ts
│   │   ├── schemas/          # JSON Schema
│   │   │   └── tenant.schema.ts
│   │   └── middlewares/      # 中间件
│   │       ├── auth.middleware.ts
│   │       └── error.middleware.ts
│   ├── shared/               # 共享代码
│   │   ├── errors/           # 错误定义
│   │   │   ├── base.error.ts
│   │   │   └── business.error.ts
│   │   ├── utils/            # 工具函数
│   │   └── constants/        # 常量
│   ├── config/               # 配置
│   │   └── env.ts            # 环境变量
│   └── server.ts             # 服务器入口
├── tests/
│   ├── unit/                 # 单元测试
│   ├── integration/          # 集成测试
│   └── helpers/              # 测试辅助函数
├── .env.example              # 环境变量模板
├── package.json
└── tsconfig.json
```

---

## DDD 分层架构

### 1. 展现层 (Presentation Layer)

**职责**：处理 HTTP 请求、路由、参数验证、响应格式化

**示例**：`tenant.routes.ts`

```typescript
import { FastifyPluginAsync } from 'fastify'

import { TenantService } from '@/application/services/tenant.service'

import { createTenantSchema } from './schemas/tenant.schema'

export const tenantRoutes: FastifyPluginAsync = async (fastify) => {
  const tenantService = new TenantService()

  // 创建租户
  fastify.post(
    '/tenants',
    {
      schema: createTenantSchema,
      onRequest: [fastify.authenticate],
    },
    async (request, reply) => {
      const tenant = await tenantService.createTenant(request.body)
      return reply.code(201).send(tenant)
    },
  )

  // 获取租户列表
  fastify.get('/tenants', async (request, reply) => {
    const tenants = await tenantService.getTenants(request.query)
    return reply.send(tenants)
  })
}
```

**JSON Schema 验证**：

```typescript
// schemas/tenant.schema.ts
export const createTenantSchema = {
  body: {
    type: 'object',
    required: ['name', 'type'],
    properties: {
      name: { type: 'string', minLength: 2, maxLength: 100 },
      type: { type: 'string', enum: ['ELDERLY_CARE', 'HOSPITAL', 'NURSING_HOME'] },
      contactPhone: { type: 'string', pattern: '^1[3-9]\\d{9}$' },
    },
  },
  response: {
    201: {
      type: 'object',
      properties: {
        id: { type: 'string' },
        name: { type: 'string' },
        type: { type: 'string' },
        createdAt: { type: 'string', format: 'date-time' },
      },
    },
  },
}
```

### 2. 应用层 (Application Layer)

**职责**：协调领域对象、实现用例、事务管理

**示例**：`tenant.service.ts`

```typescript
import { Tenant } from '@/domain/aggregates/tenant/tenant'
import { TenantCreatedEvent } from '@/domain/events/tenant-created.event'
import { TenantRepository } from '@/infrastructure/repositories/tenant.repository'
import { EventBus } from '@/shared/event-bus'

import { CreateTenantDto } from './dtos/tenant.dto'

export class TenantService {
  private tenantRepo = new TenantRepository()
  private eventBus = new EventBus()

  async createTenant(dto: CreateTenantDto): Promise<Tenant> {
    // 1. 领域验证
    const tenant = Tenant.create(dto)

    // 2. 持久化
    await this.tenantRepo.save(tenant)

    // 3. 发布领域事件
    const event = new TenantCreatedEvent(tenant)
    await this.eventBus.publish(event)

    return tenant
  }

  async getTenants(query: any): Promise<Tenant[]> {
    return this.tenantRepo.findMany(query)
  }
}
```

### 3. 领域层 (Domain Layer)

**职责**：业务逻辑、领域规则、实体和值对象

**示例**：`tenant.ts` (聚合根)

```typescript
import { Address } from '@/domain/value-objects/address'

export class Tenant {
  private constructor(
    public readonly id: string,
    public name: string,
    public type: TenantType,
    public address?: Address,
    public readonly createdAt: Date = new Date(),
  ) {}

  // 工厂方法
  static create(props: CreateTenantProps): Tenant {
    // 领域规则验证
    if (!props.name || props.name.length < 2) {
      throw new Error('租户名称至少2个字符')
    }

    return new Tenant(
      generateId(),
      props.name,
      props.type,
      props.address ? Address.create(props.address) : undefined,
    )
  }

  // 业务方法
  updateName(newName: string): void {
    if (newName === this.name) return

    // 领域规则
    if (newName.length < 2) {
      throw new Error('租户名称至少2个字符')
    }

    this.name = newName
  }

  // 状态查询
  isActive(): boolean {
    return this.status === 'ACTIVE'
  }
}

export enum TenantType {
  ELDERLY_CARE = 'ELDERLY_CARE',
  HOSPITAL = 'HOSPITAL',
  NURSING_HOME = 'NURSING_HOME',
}
```

### 4. 基础设施层 (Infrastructure Layer)

**职责**：数据持久化、外部服务集成、技术实现

**示例**：`tenant.repository.ts`

```typescript
import { PrismaClient } from '@prisma/client'

import { Tenant } from '@/domain/aggregates/tenant/tenant'

export class TenantRepository {
  private prisma = new PrismaClient()

  async save(tenant: Tenant): Promise<void> {
    await this.prisma.tenant.create({
      data: {
        id: tenant.id,
        name: tenant.name,
        type: tenant.type,
        address: tenant.address?.toJSON(),
        createdAt: tenant.createdAt,
      },
    })
  }

  async findById(id: string): Promise<Tenant | null> {
    const data = await this.prisma.tenant.findUnique({
      where: { id },
    })

    if (!data) return null

    return this.toDomain(data)
  }

  async findMany(query: any): Promise<Tenant[]> {
    const data = await this.prisma.tenant.findMany({
      where: query,
    })

    return data.map(this.toDomain)
  }

  // 数据映射
  private toDomain(data: any): Tenant {
    return Tenant.fromPersistence(data)
  }
}
```

---

## Prisma 使用规范

### Schema 设计

```prisma
// schema.prisma
model Tenant {
  id          String   @id @default(cuid())
  name        String   @db.VarChar(100)
  type        TenantType
  address     Json?
  status      TenantStatus @default(ACTIVE)

  // 审计字段
  createdAt   DateTime @default(now()) @map("created_at")
  updatedAt   DateTime @updatedAt @map("updated_at")
  deletedAt   DateTime? @map("deleted_at")

  // 关系
  sites       TenantSite[]
  orders      Order[]

  @@map("tenants")
  @@index([status, deletedAt])
}

enum TenantType {
  ELDERLY_CARE
  HOSPITAL
  NURSING_HOME
}

enum TenantStatus {
  ACTIVE
  INACTIVE
  SUSPENDED
}
```

### 迁移管理

```bash
# 生成迁移
pnpm prisma migrate dev --name add_tenant_table

# 应用迁移 (生产)
pnpm prisma migrate deploy

# 重置数据库 (开发)
pnpm prisma migrate reset
```

### 查询最佳实践

```typescript
// ✅ 好的做法：选择需要的字段
const tenant = await prisma.tenant.findUnique({
  where: { id },
  select: {
    id: true,
    name: true,
    type: true,
  },
});

// ✅ 好的做法：使用事务
await prisma.$transaction(async (tx) => {
  const tenant = await tx.tenant.create({ data: tenantData });
  await tx.tenantSite.create({ data: { tenantId: tenant.id, ...siteData } });
});

// ❌ 坏的做法：N+1 查询
const tenants = await prisma.tenant.findMany();
for (const tenant of tenants) {
  const sites = await prisma.tenantSite.findMany({ where: { tenantId: tenant.id } });
}

// ✅ 好的做法：使用 include
const tenants = await prisma.tenant.findMany({
  include: { sites: true },
});
```

---

## 错误处理

### 错误类型定义

```typescript
// shared/errors/base.error.ts
export abstract class AppError extends Error {
  constructor(
    public readonly code: string,
    public readonly message: string,
    public readonly statusCode: number = 500,
  ) {
    super(message)
    this.name = this.constructor.name
  }
}

// shared/errors/business.error.ts
export class BusinessError extends AppError {
  constructor(code: string, message: string) {
    super(code, message, 400)
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string) {
    super('NOT_FOUND', `${resource} 不存在`, 404)
  }
}
```

### 全局错误处理

```typescript
// middlewares/error.middleware.ts
export const errorHandler = async (error: Error, request: any, reply: any) => {
  if (error instanceof AppError) {
    return reply.code(error.statusCode).send({
      code: error.code,
      message: error.message,
    })
  }

  // 未知错误
  request.log.error(error)
  return reply.code(500).send({
    code: 'INTERNAL_ERROR',
    message: '服务器内部错误',
  })
}
```

---

## 认证与授权

### JWT 认证

```typescript
// middlewares/auth.middleware.ts
import { FastifyReply, FastifyRequest } from 'fastify'

declare module 'fastify' {
  interface FastifyRequest {
    user?: {
      id: string
      role: string
    }
  }
}

export async function authenticate(request: FastifyRequest, reply: FastifyReply) {
  try {
    const token = request.headers.authorization?.replace('Bearer ', '')
    if (!token) {
      return reply.code(401).send({ message: '未授权' })
    }

    const payload = await request.server.jwt.verify(token)
    request.user = payload
  } catch (err) {
    return reply.code(401).send({ message: '令牌无效' })
  }
}
```

---

## 测试规范

### 单元测试

```typescript
// tests/unit/tenant.service.test.ts
import { describe, expect, it, vi } from 'vitest'

import { TenantService } from '@/application/services/tenant.service'

describe('TenantService', () => {
  it('应该成功创建租户', async () => {
    const service = new TenantService()
    const dto = { name: '测试养老院', type: 'ELDERLY_CARE' }

    const tenant = await service.createTenant(dto)

    expect(tenant.name).toBe('测试养老院')
    expect(tenant.type).toBe('ELDERLY_CARE')
  })
})
```

### 集成测试

```typescript
// tests/integration/tenant.api.test.ts
import { beforeAll, describe, expect, it } from 'vitest'

import { build } from '@/server'

describe('Tenant API', () => {
  let app: Awaited<ReturnType<typeof build>>

  beforeAll(async () => {
    app = await build()
  })

  it('POST /tenants 应该创建租户', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/api/tenants',
      payload: { name: '测试养老院', type: 'ELDERLY_CARE' },
    })

    expect(response.statusCode).toBe(201)
    expect(response.json()).toMatchObject({
      name: '测试养老院',
      type: 'ELDERLY_CARE',
    })
  })
})
```

---

## 性能优化

### 数据库查询优化

- ✅ 使用索引 (`@@index`)
- ✅ 分页查询 (`skip` + `take`)
- ✅ 字段选择 (`select`)
- ✅ 批量操作 (`createMany`, `updateMany`)

### 缓存策略

```typescript
// infrastructure/cache/redis.client.ts
import { Redis } from 'ioredis'

export class CacheService {
  private redis = new Redis(process.env.REDIS_URL)

  async get<T>(key: string): Promise<T | null> {
    const data = await this.redis.get(key)
    return data ? JSON.parse(data) : null
  }

  async set(key: string, value: any, ttl: number = 3600): Promise<void> {
    await this.redis.setex(key, ttl, JSON.stringify(value))
  }
}
```

---

## 参考资料

- [Fastify 官方文档](https://fastify.dev/)
- [Prisma 官方文档](https://www.prisma.io/docs)
- [DDD 最佳实践](/docs/3-technical-architecture/3-layered-architecture.md)
- [错误码规范](/docs/4-api-contracts/error-codes.md)
