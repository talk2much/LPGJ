---
title: 技术栈总览
description: 门门瘟项目的核心技术栈选型和版本说明
tags: [architecture, tech-stack, backend, web, miniapp]
version: 1.0.0
last_updated: { { DATE } }
---

# 技术栈总览

本文档描述项目的核心技术选型、版本锁定和架构决策。

---

## 技术栈全景

### 核心理念

- **Monorepo 架构**：统一管理多端代码
- **TypeScript 优先**：全栈类型安全
- **DDD 分层**：领域驱动设计
- **测试驱动**：高质量代码保障

### 技术栈矩阵

| 层次         | 技术            | 版本    | 说明          |
| ------------ | --------------- | ------- | ------------- |
| **Monorepo** | pnpm workspaces | ^9.0.0  | 包管理器      |
|              | Turborepo       | ^2.0.0  | 构建系统      |
| **后端**     | Node.js         | ^20.x   | 运行时        |
|              | Fastify         | ^5.0.0  | Web 框架      |
|              | Prisma          | ^6.0.0  | ORM           |
|              | PostgreSQL      | ^16.0   | 数据库        |
|              | Redis           | ^7.0    | 缓存          |
| **Web 前端** | React           | ^18.3.0 | UI 框架       |
|              | Vite            | ^6.0.0  | 构建工具      |
|              | Chakra UI       | ^3.0.0  | 组件库        |
|              | TanStack Query  | ^5.0.0  | 数据管理      |
|              | React Router    | ^7.0.0  | 路由          |
| **小程序**   | Taro            | ^4.0.0  | 跨端框架      |
|              | React           | ^18.3.0 | UI 框架       |
|              | NutUI           | ^4.0.0  | UI 组件库     |
| **测试**     | Vitest          | ^2.0.0  | 单元/集成测试 |
|              | Playwright      | ^1.48.0 | E2E 测试      |
|              | Testcontainers  | ^10.0.0 | 测试容器      |
| **DevOps**   | Docker          | ^27.0   | 容器化        |
|              | GitHub Actions  | -       | CI/CD         |
| **代码质量** | ESLint          | ^9.0.0  | 代码检查      |
|              | Prettier        | ^3.0.0  | 代码格式化    |
|              | TypeScript      | ^5.6.0  | 类型检查      |

---

## 后端技术栈

### Node.js + Fastify

**选择理由**：

- ⚡ **性能**：Fastify 是最快的 Node.js 框架之一
- 📋 **Schema 验证**：内置 JSON Schema 支持
- 🔌 **插件生态**：丰富的插件系统
- 🛡️ **TypeScript**：原生 TypeScript 支持

**核心依赖**：

```json
{
  "fastify": "^5.0.0",
  "@fastify/cors": "^10.0.0",
  "@fastify/jwt": "^9.0.0",
  "@fastify/multipart": "^9.0.0",
  "@fastify/cookie": "^10.0.0"
}
```

**项目结构**：

```
apps/server/
├── src/
│   ├── application/          # 应用层
│   │   ├── services/         # 应用服务
│   │   └── dtos/             # 数据传输对象
│   ├── domain/               # 领域层
│   │   ├── aggregates/       # 聚合根
│   │   ├── entities/         # 实体
│   │   ├── value-objects/    # 值对象
│   │   └── events/           # 领域事件
│   ├── infrastructure/       # 基础设施层
│   │   ├── persistence/      # 持久化
│   │   ├── repositories/     # 仓储实现
│   │   └── external/         # 外部服务
│   ├── presentation/         # 展现层
│   │   ├── routes/           # 路由
│   │   └── schemas/          # JSON Schema
│   ├── shared/               # 共享代码
│   │   ├── errors/           # 错误处理
│   │   └── utils/            # 工具函数
│   └── server.ts             # 入口文件
├── prisma/
│   └── schema.prisma         # Prisma Schema
└── tests/                    # 测试
```

### Prisma ORM

**选择理由**：

- 🎯 **类型安全**：自动生成 TypeScript 类型
- 📊 **迁移管理**：强大的数据库迁移工具
- 🔍 **查询构建器**：类型安全的查询 API
- 🧪 **测试友好**：支持测试容器

**核心配置**：

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}
```

**最佳实践**：

- ✅ 使用 `@@map` 和 `@map` 映射数据库命名
- ✅ 定义明确的关系和约束
- ✅ 使用软删除 (`deletedAt`)
- ✅ 添加审计字段 (`createdAt`, `updatedAt`)

---

## Web 前端技术栈

### React + Vite + Chakra UI

**选择理由**：

- ⚡ **Vite**：极速的开发体验
- 🎨 **Chakra UI**：现代化的组件库
- 🔥 **React 18**：并发渲染、Suspense
- 📦 **TypeScript**：类型安全

**核心依赖**：

```json
{
  "react": "^18.3.0",
  "react-dom": "^18.3.0",
  "vite": "^6.0.0",
  "@chakra-ui/react": "^3.0.0",
  "@tanstack/react-query": "^5.0.0",
  "react-router": "^7.0.0"
}
```

**项目结构**：

```
apps/web/
├── src/
│   ├── features/             # 功能模块
│   │   ├── auth/             # 认证模块
│   │   ├── tenant/           # 租户模块
│   │   └── ...
│   ├── components/           # 通用组件
│   │   ├── ui/               # UI 组件
│   │   └── layout/           # 布局组件
│   ├── hooks/                # 自定义 Hooks
│   ├── lib/                  # 工具库
│   │   ├── api-client.ts     # API 客户端
│   │   └── query-client.ts   # TanStack Query 配置
│   ├── routes/               # 路由定义
│   ├── styles/               # 全局样式
│   └── main.tsx              # 入口文件
└── public/                   # 静态资源
```

### 状态管理策略

- **服务端状态**：TanStack Query (React Query)
- **URL 状态**：React Router
- **Form 状态**：React Hook Form
- **UI 状态**：React useState / useReducer

---

## 小程序技术栈

### Taro + React

**选择理由**：

- 📱 **多端支持**：微信、支付宝、H5 等
- ⚛️ **React 语法**：与 Web 端统一技术栈
- 📦 **组件复用**：共享业务逻辑

**核心依赖**：

```json
{
  "@tarojs/taro": "^4.0.0",
  "@tarojs/components": "^4.0.0",
  "@tarojs/runtime": "^4.0.0",
  "@tarojs/react": "^4.0.0",
  "@nutui/nutui-react-taro": "^4.0.0"
}
```

**项目结构**：

```
apps/miniapp/
├── src/
│   ├── pages/                # 页面
│   │   ├── index/
│   │   └── ...
│   ├── components/           # 组件
│   ├── services/             # API 服务
│   ├── hooks/                # 自定义 Hooks
│   ├── utils/                # 工具函数
│   └── app.tsx               # 入口文件
├── config/                   # Taro 配置
│   ├── dev.ts
│   └── prod.ts
└── project.config.json       # 小程序配置
```

---

## 测试技术栈

### Vitest (单元 + 集成测试)

**选择理由**：

- ⚡ **快速**：基于 Vite 的极速测试
- 🔄 **兼容 Jest**：API 兼容，迁移方便
- 📊 **覆盖率**：内置 c8 覆盖率报告

**配置示例**：

```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    globals: true,
    environment: 'node', // 或 'jsdom' (前端测试)
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      threshold: {
        lines: 80,
        functions: 80,
        branches: 80,
        statements: 80,
      },
    },
  },
})
```

### Playwright (E2E 测试)

**选择理由**：

- 🎭 **多浏览器**：Chromium、Firefox、WebKit
- 📸 **截图视频**：自动截图和录制
- 🔍 **调试工具**：强大的调试体验

**配置示例**：

```typescript
// playwright.config.ts
import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests/e2e',
  use: {
    baseURL: 'http://localhost:5173',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  webServer: {
    command: 'pnpm --filter web dev',
    port: 5173,
  },
})
```

---

## 基础设施

### 数据库

- **PostgreSQL 16**：主数据库
- **Redis 7**：缓存 + Session 存储
- **MinIO / 阿里云 OSS**：对象存储

### 容器化

```yaml
# docker-compose.yml
services:
  postgres:
    image: postgres:16-alpine
    ports:
      - '5432:5432'
    environment:
      POSTGRES_DB: hualutong
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres

  redis:
    image: redis:7-alpine
    ports:
      - '6379:6379'
```

---

## 代码质量工具

### ESLint + Prettier

**统一配置**：

```json
{
  "extends": [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:react/recommended",
    "prettier"
  ],
  "plugins": ["@typescript-eslint", "react", "react-hooks"],
  "rules": {
    "@typescript-eslint/no-explicit-any": "warn",
    "react-hooks/rules-of-hooks": "error"
  }
}
```

### Git Hooks (Husky + lint-staged)

```json
{
  "lint-staged": {
    "*.{ts,tsx}": ["eslint --fix", "prettier --write"],
    "*.{json,md}": ["prettier --write"]
  }
}
```

---

## 版本锁定策略

### 包管理器锁定

- 使用 `pnpm-lock.yaml` 锁定依赖版本
- 禁止使用 `^` 或 `~` 自动升级主要依赖
- 定期手动升级依赖并测试

### 兼容性约束

```json
{
  "engines": {
    "node": ">=20.0.0",
    "pnpm": ">=9.0.0"
  }
}
```

---

## 架构决策记录 (ADR)

| ADR     | 决策           | 理由                             |
| ------- | -------------- | -------------------------------- |
| ADR-001 | 使用 Monorepo  | 统一管理、代码复用、原子提交     |
| ADR-002 | 选择 Fastify   | 性能、TypeScript 支持、插件生态  |
| ADR-003 | 选择 Prisma    | 类型安全、迁移管理、测试友好     |
| ADR-004 | 选择 Chakra UI | 组件丰富、可定制、无障碍支持     |
| ADR-005 | 选择 Taro      | 多端统一、React 语法、生态成熟   |
| ADR-006 | 选择 Vitest    | 速度快、Vite 原生集成、Jest 兼容 |

---

## 参考资源

- [Fastify 官方文档](https://fastify.dev/)
- [Prisma 官方文档](https://www.prisma.io/docs)
- [Chakra UI 文档](https://chakra-ui.com/)
- [Taro 文档](https://taro-docs.jd.com/)
- [Vitest 文档](https://vitest.dev/)
- [Playwright 文档](https://playwright.dev/)
