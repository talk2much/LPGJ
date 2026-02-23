---
name: tech-stack-knowledge
description: 提供 MMW 技术栈的共享知识。包括前端、后端、数据库、API 契约和基础设施的核心技术选型与最佳实践。当用户询问技术栈详情、架构决策或跨端通信方式时使用。
---

# MMW Tech Stack Knowledge

提供 MMW (Modular Monolith Web) 架构的核心技术知识。此 Skill 作为单一事实来源，供其他 Skill (如 initialization, backend, frontend) 引用。

## 1. 核心技术栈 (Core Stack)

### 基础层 (Foundation)

- **语言**: TypeScript (全链路统一)
- **运行时**: Node.js (LTS)
- **Monorepo**: Turborepo + pnpm workspace

### 后端 (Backend - `apps/server`)

- **框架**: Fastify (高性能插件化架构)
- **API 契约**: @ts-rest (Contract-First, Zod Schema)
- **ORM**: Prisma (类型安全, 自动迁移)
- **数据库**: PostgreSQL
- **缓存/队列**: Redis
- **架构模式**: Modular Monolith (模块化单体) + DDD (领域驱动设计)

### 前端 Web (`apps/web`)

- **框架**: Next.js (App Router, Server Components)
- **UI 库**: Chakra UI v3
- **状态管理**: TanStack Query (Server State) + Zustand (Global Client State)
- **构建工具**: Turbopack

### 前端小程序 (`apps/miniprogram`)

- **框架**: Taro (React 语法, 多端适配)
- **UI 库**: @antmjs/vantui + Tailwind CSS
- **构建工具**: Vite

---

## 2. 核心架构模式

### 契约驱动开发 (Contract-First)

- **原理**: 前后端不直接对接 API，而是共同依赖 `packages/contracts`。
- **流程**:
  1. 定义 `.ts` 文件中的 Zod Schema (Endpoint, Input, Output)。
  2. 后端实现 Controller 时直接绑定 Contract，获得强类型约束。
  3. 前端使用 `@ts-rest/react-query` 生成 Hooks，获得完全类型安全的 Fetcher。

### 多租户架构 (Multi-Tenancy)

- **模式**: Shared Database, Shared Schema。
- **隔离**: 通过 `tenantId` 字段逻辑隔离。
- **实现**: 使用 Prisma Extension 在查询层自动注入 `where: { tenantId }`，防止越权。

### 模块化单体 (Modular Monlith)

- **结构**: `src/modules/{domain}`。
- **规则**: 模块间物理隔离，禁止跨模块引用 Prisma Model，必须通过 Service 接口通信。

---

## 3. 开发规范摘要

- **通用**: 优先使用声明式编程，减少副作用。
- **命名**: 英文驼峰命名 (camelCase)，组件/类名帕斯卡命名 (PascalCase)。
- **Git**: 遵循 Conventional Commits (`feat:`, `fix:`, `docs:` 等)。
