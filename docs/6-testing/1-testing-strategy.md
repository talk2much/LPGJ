---
title: 测试策略
description: 测试金字塔、测试覆盖率目标和测试策略
tags: [testing, strategy, quality]
version: 1.0.0
last_updated: { { DATE } }
---

# 测试策略

本文档描述项目的测试策略、测试金字塔和测试覆盖率目标。

---

## 测试金字塔

```
        /\
       /  \      E2E 测试 (10%)
      /____\     少量、关键业务流程
     /      \
    / 集成测试 \  (30%)
   /   Integration \  API、数据库、外部服务
  /______________\
 /                \
/   单元测试 Unit   \ (60%)
/____________________\ 大量、快速、独立
```

### 测试比例

| 测试类型 | 比例 | 数量 | 执行速度 | 维护成本 |
| -------- | ---- | ---- | -------- | -------- |
| 单元测试 | 60%  | 多   | 快 (ms)  | 低       |
| 集成测试 | 30%  | 中等 | 中等 (s) | 中等     |
| E2E 测试 | 10%  | 少   | 慢 (min) | 高       |

---

## 测试覆盖率目标

### 整体目标

- **行覆盖率 (Line Coverage)**: ≥ 80%
- **函数覆盖率(Function Coverage)**: ≥ 80%
- **分支覆盖率 (Branch Coverage)**: ≥ 75%
- **语句覆盖率 (Statement Coverage)**: ≥ 80%

### 分层目标

| 层次                        | 最低覆盖率 | 推荐覆盖率 |
| --------------------------- | ---------- | ---------- |
| 领域层 (Domain)             | 90%        | 95%        |
| 应用层 (Application)        | 80%        | 90%        |
| 基础设施层 (Infrastructure) | 70%        | 80%        |
| 展现层 (Presentation)       | 60%        | 70%        |

---

## 测试技术栈

### 后端测试

- **Vitest**: 单元测试 + 集成测试
- **Testcontainers**: 数据库测试容器
- **Supertest**: HTTP 接口测试

### 前端测试

- **Vitest**: 单元测试
- **Testing Library**: 组件测试
- **Playwright**: E2E 测试

---

## 单元测试 (Unit Testing)

### 定义

测试单个函数、类或组件的行为，不依赖外部资源。

### 适用场景

- ✅ 纯函数、工具函数
- ✅ 领域实体、值对象
- ✅ 业务逻辑
- ✅ React 组件 (隔离测试)

### 示例

```typescript
// utils/calculate.test.ts
import { describe, expect, it } from 'vitest'

import { calculateTotal } from './calculate'

// utils/calculate.ts
export function calculateTotal(items: { price: number; quantity: number }[]) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0)
}

describe('calculateTotal', () => {
  it('应该正确计算总价', () => {
    const items = [
      { price: 100, quantity: 2 },
      { price: 50, quantity: 3 },
    ]
    expect(calculateTotal(items)).toBe(350)
  })

  it('空数组应该返回 0', () => {
    expect(calculateTotal([])).toBe(0)
  })
})
```

---

## 集成测试 (Integration Testing)

### 定义

测试多个模块之间的协作，包括数据库、API、外部服务等。

### 适用场景

- ✅ API 端点测试
- ✅ 数据库操作测试
- ✅ 仓储层测试
- ✅ 服务间交互测试

### 示例

```typescript
// tests/integration/tenant.api.test.ts
import { PrismaClient } from '@prisma/client'
import { PostgreSqlContainer } from '@testcontainers/postgresql'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import { build } from '@/server'

describe('Tenant API Integration', () => {
  let container: any
  let prisma: PrismaClient
  let app: any

  beforeAll(async () => {
    // 启动测试容器
    container = await new PostgreSqlContainer().start()
    process.env.DATABASE_URL = container.getConnectionUri()

    prisma = new PrismaClient()
    await prisma.$connect()

    app = await build()
  })

  afterAll(async () => {
    await prisma.$disconnect()
    await app.close()
    await container.stop()
  })

  it('POST /api/tenants 应该创建租户', async () => {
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

    // 验证数据库
    const tenant = await prisma.tenant.findFirst({
      where: { name: '测试养老院' },
    })
    expect(tenant).toBeTruthy()
  })
})
```

---

## E2E 测试 (End-to-End Testing)

### 定义

从用户角度测试完整的业务流程，模拟真实用户操作。

### 适用场景

- ✅ 关键业务流程 (登录、下单、支付)
- ✅ 多步骤用户旅程
- ✅ 跨页面交互
- ✅ 回归测试

### 示例

```typescript
// tests/e2e/tenant-creation.spec.ts
import { expect, test } from '@playwright/test'

test('租户创建流程', async ({ page }) => {
  // 1. 登录
  await page.goto('/login')
  await page.fill('[name="username"]', 'admin')
  await page.fill('[name="password"]', 'password')
  await page.click('button[type="submit"]')

  // 2. 导航到租户页面
  await page.click('text=租户管理')
  await expect(page).toHaveURL('/tenants')

  // 3. 创建租户
  await page.click('text=新建租户')
  await page.fill('[name="name"]', '测试养老院')
  await page.selectOption('[name="type"]', 'ELDERLY_CARE')
  await page.fill('[name="contactPhone"]', '13800138000')
  await page.click('button:has-text("提交")')

  // 4. 验证结果
  await expect(page.locator('text=创建成功')).toBeVisible()
  await expect(page.locator('text=测试养老院')).toBeVisible()
})
```

---

## 测试策略

### 什么时候写单元测试？

- ✅ 复杂的业务逻辑
- ✅ 边界条件多的函数
- ✅ 纯函数、工具函数
- ✅ 领域实体的业务方法

### 什么时候写集成测试？

- ✅ API 端点
- ✅ 数据库操作
- ✅ 外部服务集成
- ✅ 跨层交互

### 什么时候写 E2E 测试?

- ✅ 核心业务流程
- ✅ 用户注册/登录
- ✅ 支付流程
- ✅ 重要的用户旅程

---

## 测试最佳实践

### 1. AAA 模式

```typescript
it('应该正确计算总价', () => {
  // Arrange (准备)
  const items = [{ price: 100, quantity: 2 }]

  // Act (执行)
  const total = calculateTotal(items)

  // Assert (断言)
  expect(total).toBe(200)
})
```

### 2. 隔离测试

- ❌ 测试间共享状态
- ✅ 每个测试独立、可重复
- ✅ 使用 `beforeEach` 初始化

### 3. Mock 策略

```typescript
// ✅ Mock 外部依赖
import { vi } from 'vitest'

const mockSendEmail = vi.fn()
vi.mock('@/services/email', () => ({
  sendEmail: mockSendEmail,
}))

it('应该发送邮件', async () => {
  await createTenant({ name: '测试' })
  expect(mockSendEmail).toHaveBeenCalledWith({
    to: 'admin@example.com',
    subject: '新租户创建',
  })
})
```

### 4. 测试数据管理

```typescript
// 使用工厂函数生成测试数据
export function createTenantFactory(override = {}) {
  return {
    id: 'test-id',
    name: '测试养老院',
    type: 'ELDERLY_CARE',
    ...override,
  }
}
```

---

## 测试运行

### 本地运行

```bash
# 单元测试
pnpm test:unit

# 集成测试
pnpm test:integration

# E2E 测试
pnpm test:e2e

# 所有测试
pnpm test

# 覆盖率
pnpm test:coverage
```

### CI/CD 集成

```yaml
# .github/workflows/test.yml
name: Test

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v2
      - run: pnpm install
      - run: pnpm test:coverage
      - uses: codecov/codecov-action@v3
```

---

## 覆盖率报告

### 生成报告

```bash
pnpm test:coverage
```

### 查看报告

```bash
open coverage/index.html
```

### 覆盖率阈值

```typescript
// vitest.config.ts
export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      threshold: {
        lines: 80,
        functions: 80,
        branches: 75,
        statements: 80,
      },
    },
  },
})
```

---

## 参考资料

- [Vitest 文档](https://vitest.dev/)
- [Playwright 文档](https://playwright.dev/)
- [Testing Library 文档](https://testing-library.com/)
- [测试金字塔](https://martinfowler.com/articles/practical-test-pyramid.html)
