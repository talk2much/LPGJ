---
title: 单元测试规范
description: 基于 Vitest 的单元测试编写规范和最佳实践
tags: [testing, unit-test, vitest]
version: 1.0.0
last_updated: { { DATE } }
---

# 单元测试规范

本文档描述基于 **Vitest** 的单元测试编写规范。

---

## Vitest 配置

### 后端配置

```typescript
// apps/server/vitest.config.ts
import path from 'path'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      include: ['src/**/*.ts'],
      exclude: ['src/**/*.test.ts', 'src/**/*.spec.ts'],
      threshold: {
        lines: 80,
        functions: 80,
        branches: 75,
        statements: 80,
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

### 前端配置

```typescript
// apps/web/vitest.config.ts
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom', // 使用 jsdom 模拟浏览器环境
    setupFiles: ['./tests/setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      threshold: {
        lines: 70,
        functions: 70,
        branches: 65,
        statements: 70,
      },
    },
  },
})
```

### 测试setup

```typescript
// tests/setup.ts
import * as matchers from '@testing-library/jest-dom/matchers'
import { cleanup } from '@testing-library/react'
import { afterEach, expect } from 'vitest'

// 扩展 expect
expect.extend(matchers)

// 每个测试后清理
afterEach(() => {
  cleanup()
})
```

---

## 测试文件组织

### 文件命名

- **单元测试**: `*.test.ts` 或 `*.spec.ts`
- **测试文件位置**:
  - 选项1: 与源文件同目录 `src/utils/math.ts` → `src/utils/math.test.ts`
  - 选项2: 统一测试目录 `tests/unit/math.test.ts`

### 目录结构

```
src/
├── domain/
│   └── aggregates/
│       └── tenant/
│           ├── tenant.ts
│           └── tenant.test.ts       # 单元测试
└── utils/
    ├── math.ts
    └── math.test.ts                 # 单元测试
```

---

## 测试编写规范

### 基本结构

```typescript
import { beforeEach, describe, expect, it } from 'vitest'

describe('功能模块名称', () => {
  // 准备工作
  beforeEach(() => {
    // 每个测试前执行
  })

  it('应该[期望行为]', () => {
    // Arrange (准备)
    const input = 1

    // Act (执行)
    const result = add(input, 2)

    // Assert (断言)
    expect(result).toBe(3)
  })
})
```

### 测试命名

- ✅ **好的命名**: `应该在输入无效时抛出错误`
- ❌ **差的命名**: `测试1`, `test_function`

### AAA 模式

```typescript
it('应该正确计算订单总价', () => {
  // Arrange - 准备测试数据
  const order = {
    items: [
      { price: 100, quantity: 2 },
      { price: 50, quantity: 1 },
    ],
    discount: 10,
  }

  // Act - 执行被测试的功能
  const total = calculateOrderTotal(order)

  // Assert - 验证结果
  expect(total).toBe(240) // (100*2 + 50) - 10
})
```

---

## 领域层测试

### 测试聚合根

```typescript
// domain/aggregates/tenant/tenant.test.ts
import { describe, expect, it } from 'vitest'

import { Tenant, TenantType } from './tenant'

describe('Tenant 聚合根', () => {
  describe('创建租户', () => {
    it('应该成功创建有效租户', () => {
      const tenant = Tenant.create({
        name: '测试养老院',
        type: TenantType.ELDERLY_CARE,
      })

      expect(tenant.name).toBe('测试养老院')
      expect(tenant.type).toBe(TenantType.ELDERLY_CARE)
      expect(tenant.id).toBeDefined()
    })

    it('名称少于2个字符时应该抛出错误', () => {
      expect(() => {
        Tenant.create({ name: 'A', type: TenantType.ELDERLY_CARE })
      }).toThrow('租户名称至少2个字符')
    })
  })

  describe('更新租户名称', () => {
    it('应该成功更新名称', () => {
      const tenant = Tenant.create({
        name: '旧名称',
        type: TenantType.ELDERLY_CARE,
      })

      tenant.updateName('新名称')

      expect(tenant.name).toBe('新名称')
    })

    it('新名称与旧名称相同时不应更新', () => {
      const tenant = Tenant.create({
        name: '测试',
        type: TenantType.ELDERLY_CARE,
      })

      tenant.updateName('测试')

      expect(tenant.name).toBe('测试')
    })
  })
})
```

### 测试值对象

```typescript
// domain/value-objects/address.test.ts
import { describe, expect, it } from 'vitest'

import { Address } from './address'

describe('Address 值对象', () => {
  it('应该创建有效地址', () => {
    const address = Address.create({
      province: '北京市',
      city: '北京市',
      district: '朝阳区',
      detail: '朝阳路1号',
    })

    expect(address.toString()).toBe('北京市北京市朝阳区朝阳路1号')
  })

  it('两个相同的地址应该相等', () => {
    const address1 = Address.create({
      province: '北京市',
      city: '北京市',
      district: '朝阳区',
      detail: '朝阳路1号',
    })

    const address2 = Address.create({
      province: '北京市',
      city: '北京市',
      district: '朝阳区',
      detail: '朝阳路1号',
    })

    expect(address1.equals(address2)).toBe(true)
  })
})
```

---

## 应用层测试

### 测试应用服务

```typescript
// application/services/tenant.service.test.ts
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { TenantRepository } from '@/infrastructure/repositories/tenant.repository'

import { TenantService } from './tenant.service'

// Mock 仓储
vi.mock('@/infrastructure/repositories/tenant.repository')

describe('TenantService', () => {
  let service: TenantService
  let mockRepository: any

  beforeEach(() => {
    mockRepository = {
      save: vi.fn(),
      findById: vi.fn(),
      findMany: vi.fn(),
    }

    // 注入 mock 仓储
    service = new TenantService(mockRepository)
  })

  describe('createTenant', () => {
    it('应该成功创建租户', async () => {
      const dto = { name: '测试养老院', type: 'ELDERLY_CARE' }

      const tenant = await service.createTenant(dto)

      expect(tenant.name).toBe('测试养老院')
      expect(mockRepository.save).toHaveBeenCalledWith(tenant)
    })

    it('名称为空时应该抛出错误', async () => {
      const dto = { name: '', type: 'ELDERLY_CARE' }

      await expect(service.createTenant(dto)).rejects.toThrow()
    })
  })

  describe('getTenantById', () => {
    it('应该返回租户', async () => {
      const mockTenant = { id: '1', name: '测试' }
      mockRepository.findById.mockResolvedValue(mockTenant)

      const tenant = await service.getTenantById('1')

      expect(tenant).toEqual(mockTenant)
      expect(mockRepository.findById).toHaveBeenCalledWith('1')
    })

    it('租户不存在时应该返回 null', async () => {
      mockRepository.findById.mockResolvedValue(null)

      const tenant = await service.getTenantById('999')

      expect(tenant).toBeNull()
    })
  })
})
```

---

## 工具函数测试

### 测试纯函数

```typescript
// utils/format.test.ts
import { describe, expect, it } from 'vitest'

import { formatDate, formatPhone } from './format'

describe('formatPhone', () => {
  it('应该格式化手机号', () => {
    expect(formatPhone('13800138000')).toBe('138 0013 8000')
  })

  it('非有效手机号应该返回原值', () => {
    expect(formatPhone('123')).toBe('123')
  })
})

describe('formatDate', () => {
  it('应该格式化日期', () => {
    const date = new Date('2024-01-15')
    expect(formatDate(date)).toBe('2024-01-15')
  })

  it('应该支持自定义格式', () => {
    const date = new Date('2024-01-15')
    expect(formatDate(date, 'YYYY/MM/DD')).toBe('2024/01/15')
  })
})
```

---

## React 组件测试

### 测试简单组件

```typescript
// components/TenantCard.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TenantCard } from './TenantCard';

describe('TenantCard', () => {
  it('应该渲染租户信息', () => {
    const tenant = {
      id: '1',
      name: '测试养老院',
      type: 'ELDERLY_CARE',
    };

    render(<TenantCard tenant={tenant} />);

    expect(screen.getByText('测试养老院')).toBeInTheDocument();
    expect(screen.getByText('ELDERLY_CARE')).toBeInTheDocument();
  });

  it('点击卡片应该调用 onClick', () => {
    const onClick = vi.fn();
    const tenant = { id: '1', name: '测试', type: 'ELDERLY_CARE' };

    render(<TenantCard tenant={tenant} onClick={onClick} />);

    screen.getByRole('button').click();

    expect(onClick).toHaveBeenCalledWith(tenant);
  });
});
```

### 测试带状态的组件

```typescript
// components/Counter.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Counter } from './Counter';

describe('Counter', () => {
  it('初始值应该为 0', () => {
    render(<Counter />);
    expect(screen.getByText('Count: 0')).toBeInTheDocument();
  });

  it('点击增加按钮应该增加计数', async () => {
    const user = userEvent.setup();
    render(<Counter />);

    await user.click(screen.getByRole('button', { name: '+' }));

    expect(screen.getByText('Count: 1')).toBeInTheDocument();
  });

  it('点击减少按钮应该减少计数', async () => {
    const user = userEvent.setup();
    render(<Counter initialCount={5} />);

    await user.click(screen.getByRole('button', { name: '-' }));

    expect(screen.getByText('Count: 4')).toBeInTheDocument();
  });
});
```

---

## Mock 策略

### Mock 模块

```typescript
import { vi } from 'vitest'

// Mock 整个模块
vi.mock('@/services/email', () => ({
  sendEmail: vi.fn(),
}))

// Mock 部分导出
vi.mock('@/utils/math', () => ({
  add: vi.fn(),
  subtract: (a, b) => a - b, // 真实实现
}))
```

### Mock 函数

```typescript
import { vi } from 'vitest'

const mockFn = vi.fn()

// 设置返回值
mockFn.mockReturnValue(42)
mockFn.mockResolvedValue('async result')

// 设置实现
mockFn.mockImplementation((x) => x * 2)

// 验证调用
expect(mockFn).toHaveBeenCalled()
expect(mockFn).toHaveBeenCalledWith(arg1, arg2)
expect(mockFn).toHaveBeenCalledTimes(2)
```

### Mock 时间

```typescript
import { afterEach, beforeEach, vi } from 'vitest'

beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date('2024-01-15'))
})

afterEach(() => {
  vi.useRealTimers()
})

it('应该使用固定时间', () => {
  const now = new Date()
  expect(now.toISOString()).toBe('2024-01-15T00:00:00.000Z')
})
```

---

## 断言最佳实践

### 常用断言

```typescript
// 相等性
expect(value).toBe(expected) // 严格相等 (===)
expect(value).toEqual(expected) // 深度相等
expect(value).toStrictEqual(expected) // 严格深度相等

// 真值
expect(value).toBeTruthy()
expect(value).toBeFalsy()
expect(value).toBeNull()
expect(value).toBeUndefined()
expect(value).toBeDefined()

// 数字
expect(value).toBeGreaterThan(3)
expect(value).toBeLessThan(5)
expect(value).toBeCloseTo(0.3, 5) // 浮点数比较

// 字符串
expect(value).toMatch(/pattern/)
expect(value).toContain('substring')

// 数组
expect(array).toContain(item)
expect(array).toHaveLength(3)

// 对象
expect(obj).toHaveProperty('key')
expect(obj).toMatchObject({ key: 'value' })

// 异常
expect(() => fn()).toThrow()
expect(() => fn()).toThrow(Error)
expect(() => fn()).toThrow('error message')

// 异步
await expect(promise).resolves.toBe(value)
await expect(promise).rejects.toThrow()
```

---

## 测试覆盖率

### 运行覆盖率

```bash
pnpm test:coverage
```

### 查看报告

```bash
open coverage/index.html
```

### 忽略覆盖率

```typescript
/* istanbul ignore next */
if (process.env.NODE_ENV === 'test') {
  // 不会被覆盖率统计
}
```

---

## 参考资料

- [Vitest 官方文档](https://vitest.dev/)
- [Testing Library 文档](https://testing-library.com/)
- [Jest DOM Matchers](https://github.com/testing-library/jest-dom)
