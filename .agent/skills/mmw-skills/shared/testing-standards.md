# 测试标准与风格指南 (Testing Standards & Style Guide)

本文档定义了 MMW 生态系统中测试用例的标准风格和格式。所有的开发计划和测试实现都必须遵守这些准则。

## 核心原则

> [!IMPORTANT]
> **按功能分组**: 测试用例必须按照「功能模块 → 场景」的二级结构组织，便于追溯和维护。
> **覆盖率要求**: 每个功能至少覆盖 **Happy Path + 边界条件 + 异常处理** 三类场景。

---

## 1. 用例 ID 命名规范

为保证用例可追溯性，ID 必须遵循以下格式：

| 测试类型 | ID 格式                  | 示例          |
| :------- | :----------------------- | :------------ |
| 单元测试 | `TC-U-{功能编号}-{序号}` | `TC-U-F01-01` |
| 集成测试 | `TC-I-{功能编号}-{序号}` | `TC-I-F02-03` |
| E2E 测试 | `E2E-{模块缩写}-{序号}`  | `E2E-AUTH-01` |

---

## 2. 单元与集成测试标准 (后端)

**适用范围**: 业务规则、状态流转、API 契约验证。
**风格**: BDD (行为驱动开发) 使用 `describe` / `it` / `expect`。

### 2.1 代码格式约定

```typescript
describe('Feature: [功能名称]', () => {
  describe('Scenario: [场景名称]', () => {
    it('should [预期行为] when [条件]', async () => {
      // Arrange (准备)
      const input = ...;

      // Act (执行)
      const result = await ...;

      // Assert (断言)
      expect(result).toMatchObject(...);
    });
  });
});
```

### 2.2 开发计划中的文档规范 (按功能分组)

> [!CAUTION]
> **必须按功能分组展示**，每个功能模块独立成节，包含该功能的所有相关用例。

#### 格式模板

```markdown
### 2.1 单元测试 (Unit Tests)

#### F-01: [功能名称]

**测试重点**: [该功能单元测试关注的逻辑点]

| ID          | BDD 场景描述                                               | 场景类型   |
| :---------- | :--------------------------------------------------------- | :--------- |
| TC-U-F01-01 | **Given** [前置条件], **When** [操作], **Then** [预期结果] | Happy Path |
| TC-U-F01-02 | **Given** [边界条件], **When** [操作], **Then** [预期结果] | Edge Case  |
| TC-U-F01-03 | **Given** [异常条件], **When** [操作], **Then** [预期错误] | Error      |

#### F-02: [另一功能名称]

...
```

### 2.3 场景类型定义

每个测试用例必须标注场景类型：

| 场景类型        | 说明                                     | 覆盖要求               |
| :-------------- | :--------------------------------------- | :--------------------- |
| **Happy Path**  | 正常流程，符合预期的输入和操作           | 必须 (每功能至少 1 条) |
| **Edge Case**   | 边界条件，如空值、极限值、临界状态       | 必须 (每功能至少 1 条) |
| **Error**       | 异常处理，如非法输入、权限不足、资源冲突 | 必须 (每功能至少 1 条) |
| **Concurrency** | 并发场景，如竞态条件、锁冲突             | 视复杂度选配           |
| **Security**    | 安全相关，如越权访问、注入攻击           | 敏感功能必须           |

---

## 3. E2E 测试标准 (用户旅程)

**适用范围**: 跨越多个页面或服务的关键用户流程。
**风格**: 用户旅程地图 (User Journey Map) 格式。

### 格式约定 (Gherkin 风格兼容)

**标题**: [角色] - [动作] - [目标]
**前置条件**: [测试开始前的状态]

**步骤 (Steps)**:

1.  导航至 `[页面 URL]`
2.  点击 `[按钮名称]` (选择器: `data-testid="[id]"`)
3.  填写 `[输入框名称]` 值为 `[数值]`
4.  ...

**验证 (Validation)**:

- 验证 URL 变更为 `[目标 URL]`
- 验证 Toast 消息 `[消息内容]` 可见
- 验证数据库中已创建 `[实体]`

### 开发计划中的文档规范

在 `dev-plan.md` 中定义 E2E 测试时，请使用 **用户旅程清单 (User Journey Checklist)** 格式：

#### E2E-01: 用户完成免陪护服务预约

- **参与者 (Actors)**: 用户, 系统
- **前置条件**: 用户已登录，拥有有效的就诊人档案。
- **流程 (Flow)**:
  1.  [用户] 在首页选择 "免陪护一级"。
  2.  [用户] 选择一个有效的医院和科室。
  3.  [用户] 提交预约表单。
  4.  [系统] 重定向至 "订单详情" 页面。
- **检查点 (Checkpoints)**:
  - [ ] UI: "预约成功" Toast 消息可见。
  - [ ] DB: 订单状态为 `PENDING_PAYMENT`。
  - [ ] API: `POST /orders` 返回 201。

---

## 4. Test ID 命名规范

为了保证 E2E 测试的稳定性，请在前端代码中使用 `data-testid`：

### 基础元素

| 元素类型   | 命名格式                    | 示例                               |
| ---------- | --------------------------- | ---------------------------------- |
| **按钮**   | `btn-{action}[-{context}]`  | `btn-submit`, `btn-cancel-order`   |
| **输入框** | `input-{field}[-{context}]` | `input-phone`, `input-phone-login` |
| **容器**   | `container-{name}`          | `container-order-list`             |
| **链接**   | `link-{destination}`        | `link-profile`                     |

### 动态内容元素 (必须添加)

| 元素类型       | 命名格式                     | 示例                                                  |
| -------------- | ---------------------------- | ----------------------------------------------------- |
| **状态标签**   | `status-{state}`             | `status-draft`, `status-published`, `status-archived` |
| **Toast 消息** | `toast-{type}`               | `toast-success`, `toast-error`, `toast-warning`       |
| **表格行**     | `row-{entity}-{id}`          | `row-user-123`, `row-tpl-abc`                         |
| **列表项**     | `{entity}-item-{id}`         | `role-item-admin`, `tenant-item-SYSTEM`               |
| **对话框**     | `dialog-{action}[-{entity}]` | `dialog-create-user`, `dialog-confirm-delete`         |

### 操作按钮 (表格/卡片中)

| 场景         | 命名格式                          | 示例                                            |
| ------------ | --------------------------------- | ----------------------------------------------- |
| **行内按钮** | `btn-{action}-{entity}[-{id}]`    | `btn-edit-user`, `btn-delete-role-123`          |
| **确认按钮** | `btn-confirm-{action}[-{entity}]` | `btn-confirm-delete`, `btn-confirm-publish-tpl` |
| **取消按钮** | `btn-cancel-{action}`             | `btn-cancel-delete`                             |

### 命名原则

> [!IMPORTANT]
>
> 1. **唯一性**: 同一页面内 testid 必须唯一，动态内容使用 `{entity}-{id}` 格式
> 2. **可读性**: 使用 kebab-case，禁止 camelCase 或 snake_case
> 3. **语义化**: 名称应描述元素用途，而非样式或位置
> 4. **语言无关**: testid 与界面语言无关，始终使用英文

```typescript
// ✅ 正确示例：唯一且语义化
<Badge data-testid="status-published">已发布</Badge>
<Button data-testid={`btn-edit-user-${user.id}`}>编辑</Button>
<TableRow data-testid={`row-order-${order.id}`}>...</TableRow>

// ❌ 错误示例
<Badge data-testid="badge">已发布</Badge>  // 不唯一
<Button data-testid="edit_btn">编辑</Button>  // snake_case
<Button data-testid="第一个按钮">提交</Button>  // 非英文
```

---

## 5. 测试数据策略

- **单元测试**: 使用 **Factories** (如 `OrderFactory.create()`) 生成最小有效数据。
- **E2E 测试**: 使用 **Seeding Scripts** 在关键流程前验证环境状态 (如 `npm run db:seed:e2e`)。不要依赖生产数据的快照。
