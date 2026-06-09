# 4.1 架构概览 (Architecture Overview)

描述系统的技术架构、分层模型及关键组件交互。

## 1. 技术分层 (DDD Pattern)

- **Adapter Layer**: 包含 REST API、小程序网关、第三方聚合服务（AI服务）。
- **Application Layer**: 编排业务流程，处理 Command 和 Query。
- **Domain Layer**: 核心业务逻辑，包括模型、值对象、领域服务及事件。
- **Infrastructure Layer**: 数据库持久化（Prisma）、消息队列、对象存储、AI 模型集成。

## 2. 核心技术栈

- **Frontend**: React/Vite (Admin/Web/Desktop), 原生微信小程序 (Miniapp), Tailwind CSS.
- **Backend**: Node.js (TypeScript), NestJS or Fastify.
- **Persistence**: PostgreSQL, Redis.
- **AI/ML**: ComfyUI (Local/Cloud), Gemini Vision API, Segment Anything (SAM).
- **Communication**: RabbitMQ/NATS (Event Bus), WebSockets (Live Updates).

## 3. 部署形态

- 采用容器化部署 (Docker + K8s)。
- 图片资源存储于对象存储 (OSS/S3)，并配合 CDN 加速。
