# 埋点方案设计指南 (Tracking Design Guide)

埋点是数据分析的基石。一个好的埋点方案应该清晰、规范且易于实施。

## 1. 埋点核心概念

- **事件 (Event)**: 用户在系统内执行的一个具体动作。如：`signup_click`, `payment_success`。
- **用户属性 (User Properties)**: 用户的持久化状态。如：`is_vip`, `registration_date`, `last_login_city`。
- **事件属性 (Event Properties)**: 行为发生时的上下文信息。如：`product_id`, `source_channel`, `page_id`。

## 2. 命名规范

- **使用全小写和下划线**: 例如 `add_to_cart` 而不是 `AddToCart`。
- **名词+动词结构**: 更清晰地描述发生了什么。如 `order_canceled`。
- **前缀分类**:
  - `page_view_XXX`: 页面访问
  - `click_XXX`: 元素点击
  - `submit_XXX`: 表单提交
  - `api_XXX`: 后端接口触发 (Server Side)

## 3. 典型采集场景示例

### 页面访问 (Page View)

- **事件**: `page_view`
- **属性**:
  - `page_title`: 页面标题
  - `page_url`: 页面路径
  - `referrer`: 来源页面

### 核心动作 (Core Actions)

- **事件**: `checkout_started`
- **属性**:
  - `total_amount`: 订单总额
  - `items_count`: 商品数量
  - `cart_id`: 购物车 ID

## 4. 埋点实施步骤

1. **确定业务目标**: 我们想通过这些数据解答什么问题?
2. **绘制用户旅程**: 识别关键漏斗环节。
3. **编写埋点文档**: 列出所有事件及其属性。
4. **开发实施**: 前端或后端代码注入。
5. **验证数据**: 使用调试模式 (Debug Mode) 检查上报数据是否准确。

## 5. 常见陷阱

- **埋点过量**: 采集了大量没人看的无效数据。
- **命名冲突**: 两个不同的部门对同一个行为使用了不同的命名。
- **属性丢失**: 升级时忘记同步更新埋点代码。
- **时间不一致**: 前后端上报的时间戳时区不同。
