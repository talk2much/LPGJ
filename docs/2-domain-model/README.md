# 领域模型层

> **目标受众**: 后端工程师、架构师、AI 代理

本目录定义旅拍管家的通用语言、领域对象、领域事件、命令、查询和核心业务规则。

## 全局入口

- [统一语言](./ubiquitous-language.md)
- [领域事件总览](./domain-events.md)

## 限界上下文

- [相册管理](./album-management/domain.md)
  - [命令](./album-management/commands.md)
  - [查询](./album-management/queries.md)
  - [事件](./album-management/events.md)
- [修图生产](./retouching-production/domain.md)
  - [流水线](./retouching-production/pipelines.md)
  - [事件](./retouching-production/events.md)
- [专家工作台](./expert-workspace/domain.md)
  - [语义指令](./expert-workspace/semantic-commands.md)
  - [事件](./expert-workspace/events.md)
- [用户选片](./customer-selection/domain.md)
  - [购物流程](./customer-selection/shopping-flow.md)
- [销售交易](./sales-commerce/domain.md)
  - [定价策略](./sales-commerce/pricing-strategy.md)
  - [结算](./sales-commerce/settlement.md)

## AI 使用规则

- 新增或修改业务规则前，先查 [统一语言](./ubiquitous-language.md)。
- 涉及跨上下文行为时，查 [领域事件总览](./domain-events.md)。
- 若领域文档与 `packages/contracts` 冲突，API 实现以契约为准，并同步提出文档修正。
