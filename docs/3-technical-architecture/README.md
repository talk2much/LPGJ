# 技术架构层

> **目标受众**: 架构师、全栈工程师、Tech Lead、AI 代理

本目录包含系统架构、技术选型、持久化、消息、AI 集成、数据库设计和架构决策记录。

## 核心文档

- [架构概览](./architecture-overview.md)
- [技术栈总览](./2-tech-stack.md)
- [技术栈补充](./technology-stack.md)
- [PC 设计令牌](./pc-design-tokens.md)

## 架构专题

- [持久化](./6.1-persistence.md)
- [消息](./6.2-messaging.md)
- [AI 集成](./6.3-ai-integration.md)
- [数据库 Schema 设计](./database/1-schema-design.md)

## ADR

- [ADR 索引](./adr/)
- [ADR 001: 基础修图流水线重构](./adr/001-basic-retouching-pipeline-reconstruction.md)

## AI 使用规则

- 实现架构相关改动前，先确认当前代码与架构文档是否一致。
- 涉及 API 契约时，仍以 `packages/contracts/src/*.contract.ts` 为最高优先级。
