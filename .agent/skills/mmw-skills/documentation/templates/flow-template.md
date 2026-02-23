---
title: [流程名称] Flow
version: 1.0.0
status: Active
created: {{DATE}}
updated: {{DATE}}
tags: [flow, user-journey]
---

# 🗺️ [流程名称] 业务流程 (Client Flow)

## 1. 流程概述

**目标**: [描述用户通过此流程完成什么任务，例如：用户下单流程]
**涉及角色**: [例如：User, System, Payment Gateway]

## 2. 流程图 (Flowchart)

> [!TIP]
> 使用 Mermaid 描述完整路径，包括由于业务规则导致的分支。

```mermaid
sequenceDiagram
    participant User as 用户
    participant App as 客户端
    participant API as 服务端
    participant DB as 数据库

    User->>App: 点击“提交订单”
    App->>API: POST /orders
    API->>API: 校验库存 (Review Capability: Inventory)
    alt 库存充足
        API->>DB: 创建订单
        API-->>App: 返回订单 ID
        App->>User: 跳转收银台
    else 库存不足
        API-->>App: 返回错误
        App->>User: 提示库存不足
    end
```

## 3. 交互节点详情

### 节点 1: [页面/步骤名称]

- **UI 状态**: [引用设计图或描述 UI 布局]
- **核心交互**:
  - 点击 A -> 跳转 B
  - 点击 C -> 触发 D
- **异常处理**:
  - 网络错误: Toast 提示
  - 数据为空: 显示 Empty State

### 节点 2: [页面/步骤名称]

- ...

## 4. 关联能力 (Capabilities)

此流程依赖以下基础能力的支撑：

- [Order Capability](../capabilities/order.md)
- [Inventory Capability](../capabilities/inventory.md)

---

## 5. 变更记录

| 日期     | 版本  | 变更内容 | 作者       |
| :------- | :---- | :------- | :--------- |
| {{DATE}} | 1.0.0 | 初始创建 | {{AUTHOR}} |
