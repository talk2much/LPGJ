# 实现层

> **目标受众**: 前端工程师、后端工程师、AI 代理

本目录包含后端、Web、小程序和共享开发规范。

## 实现指南

- [后端实现指南](./backend/)
- [Web 实现指南](./web/)
- [小程序实现指南](./miniapp/)
- [开发规范](./development-guidelines.md)

## AI 使用规则

- 实现前先确认目标产品形态，避免把商家后台重操作放到商家小程序。
- 涉及接口时，先查 `packages/contracts/src/*.contract.ts`。
- 涉及 UI 时，先查 `docs/0-product-design/user-interfaces/` 中对应端的设计文档。
