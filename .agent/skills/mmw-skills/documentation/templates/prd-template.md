---
title: [版本号] PRD: [功能模块名称]
version: 1.0.0
status: Draft
created: {{DATE}}
updated: {{DATE}}
tags: [prd, {{VERSION}}]
---

# 📝 [版本号] PRD: [功能模块名称]

## 1. 本期目标 (Objective)

**版本**: [例如 v1.2.0]
**目标**: [简述本期迭代的核心目标，例如：支持微信支付渠道]

## 2. 范围 (Scope)

> [!IMPORTANT]
> 仅列出本期**要做**的事情。长期规则请引用 Capabilities。

### ✅ In Scope (本期要做)

1. **[功能点 1]**: [简述]
   - _关联能力_: [Capability A](../capabilities/a.md)
   - _关联流程_: [Flow B](../flows/b.md)
2. **[功能点 2]**: [简述]

### ❌ Out of Scope (本期不做)

1. [功能点 A]
2. [功能点 B]

## 3. 详细需求 & 验收标准 (Requirements & AC)

### 功能 1: [功能名称]

**用户故事**:

> As a [User], I want to [Action], so that [Benefit].

**关联规则**:

- 遵循 [Capability Name](../capabilities/xxx.md) 中的 "规则 1" 和 "规则 2"。
- 遵循 [Flow Name](../flows/xxx.md) 中的 "流程节点 3" 交互。

**验收标准 (Acceptance Criteria)**:

- **Scenario 1: [场景名称]**
  - **Given** [前置条件]
  - **When** [操作步骤]
  - **Then** [期望结果]

- **Scenario 2: [异常场景]**
  - **Given** [前置条件]
  - **When** [操作步骤]
  - **Then** [期望结果]

## 4. 埋点与数据 (Tracking)

- [ ] 事件: `click_submit_button`
- [ ] 属性: `order_id`, `amount`

## 5. 依赖检查

- [ ] API 契约已更新?
- [ ] 数据库 Schema 已更新?
- [ ] 设计稿已就绪?
