---
title: [能力名称] Capability
version: 1.0.0
status: Active
created: {{DATE}}
updated: {{DATE}}
tags: [capability, domain-name]
---

# 🏗️ [能力名称] 能力定义 (Capability)

## 1. 能力概述

**定义**: [一句话描述该能力做什么，例如：订单超时取消能力]
**所属领域**: [例如：Order Domain]
**对应代码模块**: `apps/server/src/modules/order`

## 2. 核心规则 (Business Rules)

> [!IMPORTANT]
> 此处定义**长期有效**的业务规则。版本迭代只会修改这里，而不是在 PRD 重复描述。

### 规则 1: [规则名称]

- **描述**: [详细描述规则逻辑]
- **参数**:
  - `param1`: [默认值]
- **示例**:
  - 情况 A: 系统应...
  - 情况 B: 系统应...

### 规则 2: [规则名称]

- ...

## 3. 状态机 (State Machine)

如果该能力涉及状态流转，请在此定义：

```mermaid
stateDiagram-v2
    [*] --> Pending
    Pending --> Paid : 支付成功
    Pending --> Cancelled : 超时/手动取消
    Paid --> [*]
```

## 4. 依赖关系

- **依赖的能力**:
  - [Payment Capability](../payment/README.md)
  - [Notification Capability](../notification/README.md)

## 5. 数据结构 (Data Structures)

仅描述核心业务字段，详细 Schema 见 `docs/2-domain-model`。

| 字段     | 类型     | 说明     | 业务约束       |
| :------- | :------- | :------- | :------------- |
| status   | enum     | 订单状态 | 必须符合状态机 |
| expireAt | datetime | 过期时间 | 创建时自动计算 |

---

## 6. 变更记录

| 日期     | 版本  | 变更内容 | 作者       |
| :------- | :---- | :------- | :--------- |
| {{DATE}} | 1.0.0 | 初始创建 | {{AUTHOR}} |
