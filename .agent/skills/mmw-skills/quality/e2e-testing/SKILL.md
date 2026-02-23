---
name: performing-e2e-testing
description: 执行 Web、小程序和 API 层的端到端（E2E）和集成测试。当用户提到测试、Playwright、Cypress、Vitest 或 API 集成测试时使用。
---

# E2E Testing Skill

## 何时使用此 skill

- 需要为 Web 页面编写端到端测试时（Playwright）。
- 需要为 API 契约编写集成测试时（Vitest + @ts-rest）。
- 需要为小程序组件编写逻辑测试时（Taro + Vitest）。
- 在 CI/CD 流程中配置自动化测试时。

## 工作流程

1. **识别测试范围**：确定是 UI 层（Web/小程序）还是逻辑层（API）。
2. **设计测试用例 (Test Case Design & Review)**：
   - **强制要求**：在开始编写任何测试脚本（Playwright 或 Vitest）之前，必须先将测试用例清单以 Markdown 表格形式提交给用户审阅。
   - 清单应包含：用例编号、测试目标、前置条件（API Seeding 内容）、操作步骤、预期结果。
   - **用户确认**：只有在用户明确回复“同意用例划分”或类似确认后，方可进入编码阶段。
3. **选择工具栈**：
   - **Web E2E**: Playwright (首选) 或 Cypress。命名为 `*.e2e.test.ts`。
   - **API Module Integration (模块集成测试)**: Vitest + `app.inject` + Prisma。命名为 `*.int.test.ts`。
   - **API System E2E (跨模块端到端测试)**: Vitest + `app.inject` + Prisma。命名为 `*.e2e.test.ts`。
   - **Miniapp E2E（标准化）**: Jest + `miniprogram-automator`。命名为 `*.test.cjs`。
   - **Miniapp Logic**: Taro + Vitest（仅组件/函数逻辑）。
4. **数据策略 (API-First Setup & Cleanup)**：
   - **Setup (API > UI)**: 严禁使用 UI 操作进行繁琐的数据准备。应编写 Fixture (`createTenant`) 调用后端 API 快速生成数据。
   - **Isolation (Namespace)**: **禁止**使用 `clean-db`。所有测试数据必须包含唯一标识 (如 `faker.string.uuid()`)，确保并行执行互不干扰。
   - **Teardown (Auto-Cleanup)**: 遵循“谁创建谁清理”原则。Factory/Fixture 必须记录创建的资源 ID，并利用 `test.afterEach` 或 `teardown` 钩子自动调用 API 删除数据。

5. **编写与执行**：
   - 遵循 TDD 模式（先写测试，再实现逻辑）。
   - 运行 `npm run test` 或 `npx playwright test`。
6. **验证结果**：检查断言是否覆盖所有边界情况。
7. **记录验证过程（Walkthrough）**：
   - 将测试执行结果记录到 `docs/10-project-management/walkthrough/`。
   - 包含测试通过率、发现的问题和修复记录。
   - 附上关键测试截图或失败日志。
   - 参考 [Documentation Skill](../../documentation/SKILL.md) 中的 Walkthrough 模板。

## 🎯 选择器优先级金字塔 (Selector Priority)

> [!IMPORTANT]
> **严格按优先级选择定位策略**，避免多元素匹配和测试不稳定。

```
                    ┌─────────────────┐
                    │   data-testid   │ ← 最优先：专为测试设计
                    ├─────────────────┤
                    │ getByRole + 唯一 │ ← 次优先：语义化 + 唯一约束
                    │     约束条件     │   (如 dialog 内的 button)
                    ├─────────────────┤
                    │   getByLabel    │ ← 表单首选
                    ├─────────────────┤
                    │ Scoped locator  │ ← 容器内定位
                    │  (chain/within) │
                    ├─────────────────┤
                    │   getByText     │ ← ⛔ 禁止单独使用
                    └─────────────────┘
```

### 选择器使用决策树

```mermaid
graph TD
    Start[需要定位元素] --> Q1{元素是否<br>交互型?}
    Q1 -->|是| Q2{是否表单输入?}
    Q1 -->|否| Q3{是状态/结果<br>展示?}

    Q2 -->|是| A1[getByLabel<br>或 getByTestId]
    Q2 -->|否| Q4{页面唯一?}

    Q4 -->|是| A2[getByRole with name]
    Q4 -->|否| A3[必须用 data-testid]

    Q3 -->|是| A4[必须用 data-testid<br>如 status-xxx]
    Q3 -->|否| A5[Scoped locator<br>容器内定位]

    style A3 fill:#ffcccc
    style A4 fill:#ffcccc
```

---

## ⛔ 禁止模式 (Anti-patterns)

> [!CAUTION]
> 以下模式**严禁使用**，会导致多元素匹配或测试不稳定。

### 1. 禁止单独使用 `getByText()`

```typescript
// ❌ 错误：可能匹配多个包含该文本的元素
await page.getByText('提交').click()
await expect(page.getByText(roleName)).toBeVisible()

// ✅ 正确：使用 data-testid
await page.getByTestId('btn-submit').click()
await expect(page.getByTestId(`role-item-${roleCode}`)).toBeVisible()
```

### 2. 禁止多语言正则匹配

```typescript
// ❌ 错误：正则可能匹配意外元素
page.getByRole('button', { name: /create|新建/i })
page.getByText(/published|已发布/i)

// ✅ 正确：使用 data-testid，与语言无关
page.getByTestId('btn-create')
page.getByTestId('status-published')
```

### 3. 禁止依赖动态内容文本

```typescript
// ❌ 错误：依赖动态生成的名称
await expect(page.getByText(`测试角色_${tplCode}`)).toBeVisible()

// ✅ 正确：使用包含唯一标识的 testid
await expect(page.getByTestId(`role-item-${roleCode}`)).toBeVisible()
```

### 4. 禁止 `.first()` / `.nth()` 兜底

```typescript
// ❌ 错误：隐藏了多元素匹配问题
page.getByRole('button', { name: /edit/i }).first().click()

// ✅ 正确：确保选择器唯一，或使用 scoped locator
const row = page.getByTestId(`row-user-${userId}`)
await row.getByTestId('btn-edit').click()
```

---

## 📋 强制 `data-testid` 场景

以下元素类型**必须**添加 `data-testid`：

| 元素类型       | 命名格式                | 示例                                        |
| -------------- | ----------------------- | ------------------------------------------- |
| **状态标签**   | `status-{state}`        | `status-draft`, `status-published`          |
| **Toast 消息** | `toast-{type}`          | `toast-success`, `toast-error`              |
| **表格行**     | `row-{entity}-{id}`     | `row-user-123`, `row-tpl-abc`               |
| **列表项**     | `{entity}-item-{id}`    | `role-item-admin`, `tenant-item-SYSTEM`     |
| **确认按钮**   | `btn-confirm-{action}`  | `btn-confirm-delete`, `btn-confirm-publish` |
| **对话框**     | `dialog-{action}`       | `dialog-create-user`, `dialog-confirm`      |
| **操作按钮组** | `btn-{action}-{entity}` | `btn-edit-user`, `btn-delete-role`          |

---

## 指令

### 0. 小程序测试规范（项目无关）

- **分层标准**：
  - `L1` API/后端链路：必须可在 CI 稳定执行（不依赖微信客户端）。
  - `L2` Miniapp Jest E2E：`jest + miniprogram-automator`，覆盖页面可访问与关键交互。
  - `L3` 真机能力回归：登录授权手机号、支付等，要求真实 `AppID` 与环境配置。
- **目录建议**：
  - `apps/<miniapp>/e2e/jest/*.test.cjs`
  - 根配置：`jest.miniapp.config.cjs`
- **命令约定**：
  - `e2e:mini:jest:user`
  - `e2e:mini:jest:provider`
  - `e2e:mini:jest`（聚合）
- **基线用例（每个小程序必须具备）**：
  - 登录页可打开（首屏可见）
  - 首页可打开（或被登录守卫拦截到登录页）
  - 订单页可打开（同上）
  - 我的页可打开（同上）
- **跳过策略**：
  - 默认**不允许 skip**（包括 `touristappid` 场景），优先走短信验证码链路进行自动化。
  - 仅在“微信 DevTools CLI 不存在或不可用”这类外部硬性条件缺失时，允许短暂跳过并必须输出明确原因。
  - 禁止用 `skip` 规避断言失败；断言失败必须修复用例或代码。

### 1. Web E2E (Playwright)

- **语言要求**: `test.describe` 和 `test` 的描述内容必须使用 **中文**。
- **开发计划联动**: 在测试文件头部或 `test.describe` 块中, 必须标注关联的开发计划任务 ID (如: `// Task: [WEB-01]`)。
- **Page Object Model (POM)**: 严禁在测试文件中编写大量的原始选择器 (`page.locator(...)`)。必须使用 POM 模式封装页面元素和交互逻辑。
  - **规范**: 将 Page Class 提取到 `e2e/pages/` 目录下的独立文件中 (如 `e2e/pages/LoginPage.ts`)，禁止在 spec 文件中定义 Class。
  - **复用**: 确保 Page Object 可在不同测试用例间复用。
- **语义化表达**: 测试代码应具有高度可读性 (如: `await loginPage.login('user', 'pass')` 优于一堆 `fill` 和 `click`)。
- **选择器规范**: 必须遵循 [Testing Standards](../../shared/testing-standards.md) 中的 Test ID 命名约定 (如 `btn-submit`, `input-username`)。
- **Fixtures & Factories**: 复杂测试数据准备必须封装在 Fixtures 中 (如 `import { test } from './fixtures'`)，禁止在测试中直接调用 API 或写 Hardcode 数据。
- 使用 `await expect(page).toHaveURL()` 验证导航。
- 在 `playwright.config.ts` 中配置多环境支持。

### 2. 测试粒度 (Test Granularity)

- **原子化测试 (Atomic Tests)**：
  - **CRUD 必须拆分**：严禁将 Create/Update/Delete 写在一个 `test()` 或依赖顺序的 `test.describe.serial()` 中。
  - **独立运行**：每个测试必须具备独立运行的能力 (Isolation)。
  - **用例划分原则**：
    - **Create (UI)**: UI 填写表单 -> 提交 -> API 验证数据库数据。
    - **Update (Hybrid)**: **API** 预创建数据 -> UI 查找并点击编辑 -> UI 修改并保存 -> UI/API 验证更新。
    - **Delete (Hybrid)**: **API** 预创建数据 -> UI 查找并点击删除 -> UI 确认 -> API 验证数据已销毁。
  - **API Seeding**：
    - 测试 "Update" 时，必须在 `test()` 内部使用 Factory (API) 预先创建数据，而不是依赖上一个 "Create" 测试的结果。
    - 测试 "Delete" 时，必须在 `test()` 内部使用 Factory (API) 预先创建数据。
  - **反模式**：❌ `test('Create')` -> `test('Update')` -> `test('Delete')` (依赖上下文)。
  - **最佳实践**：✅ 各测试用例互不依赖，可乱序执行。

### 3. API 集成测试 (int.test.ts / e2e.test.ts)

- **性能优先**: 统一使用 Fastify 的 `app.inject` 进行请求模拟, 不开启外部端口。
- **Contract 校验**: 使用 `@ts-rest/core` (Client 模式) 或在 Controller 测试中验证响应是否符合契约定义。
- **环境隔离**: 每个模块测试应保证环境独立。优先在本地使用 `DATABASE_URL` 配合 `TRUNCATE` 或事务回滚。
- **命名规范**:
  - 模块内测试（Controller/Service 链路）：`{module}.int.test.ts`
  - 跨模块业务场景测试：`tests/{feature}.e2e.test.ts`

### 4. 测试质量 Checklist

- [ ] 所有的 ID 选择器是否唯一？
- [ ] 是否处理了异步加载和等待？
- [ ] 测试数据是否在运行后清理？
- [ ] 是否覆盖了异常路径（4xx, 5xx）？

---

## 🐞 调试技巧 (Debugging Tips)

> [!IMPORTANT]
> E2E 测试失败时，遵循 [系统化调试 Skill](../systematic-debugging/SKILL.md) 的四阶段流程：**复现 → 定位 → 修复 → 验证**

### 快速诊断流程

详细流程请参考项目中的 [`e2e/DEBUG_CHECKLIST.md`](file:///path/to/e2e/DEBUG_CHECKLIST.md)，这里列出核心步骤：

#### 🔴 第一步：复现 (1-2 分钟)

```bash
# 单独运行失败的测试
npx playwright test --grep "TEST-ID" --headed --workers=1

# 验证稳定性 (运行 3 次)
for i in {1..3}; do npx playwright test --grep "TEST-ID"; done
```

**判断**:

- 全部失败 → 稳定失败 (容易修复)
- 时而成功 → Flaky 测试 (需修复时序/并发问题)

#### 🔍 第二步：定位 (5-10 分钟)

**推荐工具 (按优先级)**:

1. **Playwright UI 模式** (最强大! 必学! 🌟)

   ```bash
   npm run test:e2e:ui
   ```

   - ✅ 可视化每一步的 DOM 状态
   - ✅ 暂停、回放、单步执行
   - ✅ 实时测试选择器
   - ✅ 查看网络请求和 Console 日志

2. **查看失败报告**

   ```bash
   npm run test:e2e:report
   ```

   - 查看截图 (自动生成)
   - 播放视频 (失败时录制)
   - 查看错误堆栈

3. **Inspector 调试模式**

   ```bash
   npm run test:e2e:debug -- --grep "TEST-ID"
   ```

   - 逐步执行每个操作
   - 在每一步验证选择器

4. **使用调试辅助函数**

   ```typescript
   import { debugScreenshot, debugSelector, waitForApiCall } from './helpers/debug'

   test('调试示例', async ({ page }) => {
     // 列出所有匹配的元素
     await debugSelector(page, 'button')

     // 截图当前状态
     await debugScreenshot(page, '点击前的状态')

     // 监听并打印 API 调用
     await waitForApiCall(page, /\/api\/hospitals/, 'POST')
   })
   ```

#### 🛠️ 第三步：修复 (5-10 分钟)

**常见问题及解决方案**:

| 问题类型         | 症状                    | 解决方案                                          |
| ---------------- | ----------------------- | ------------------------------------------------- |
| **选择器不稳定** | `strict mode violation` | 使用 `data-testid` 替代 `getByText`               |
| **时序问题**     | `Timeout exceeded`      | 等待 API 响应: `waitForResponse()`                |
| **Toast 消失**   | `Element not visible`   | 立即断言或使用 `waitForToast()`                   |
| **数据冲突**     | 偶发失败                | 使用唯一名称: `name_${Date.now()}`                |
| **加载未完成**   | 元素未出现              | 等待: `waitForSelector('[data-loading="false"]')` |

**示例修复**:

```typescript
// ❌ 错误
await page.getByText('创建').click()
await expect(page.getByText('成功')).toBeVisible()

// ✅ 正确
await page.getByTestId('btn-create').click()
await page.waitForResponse((resp) => resp.url().includes('/api/...'))
await expect(page.getByTestId('toast-success')).toContainText('成功')
```

#### ✅ 第四步：验证 (2-5 分钟)

```bash
# 运行 5 次确保稳定
for i in {1..5}; do npx playwright test --grep "TEST-ID"; done

# 运行整个文件确保无回归
npx playwright test hospital.e2e.test.ts

# 并行运行验证数据隔离
npx playwright test hospital.e2e.test.ts --workers=4
```

### 调试工具速查表

```bash
# 核心命令
npm run test:e2e:ui              # UI 模式 (推荐!)
npm run test:e2e:headed          # 可视化运行
npm run test:e2e:debug           # Inspector 调试
npm run test:e2e:report          # 查看报告
npm run test:e2e:single -- "ID"  # 运行单个测试

# 高级调试
DEBUG=pw:api npx playwright test  # 详细日志
npx playwright test --trace on    # 记录完整 trace
```

### 调试辅助函数库

项目提供了 `e2e/helpers/debug.ts` 工具库：

- `waitForApiCall(page, pattern, method)` - 监听并打印 API 调用
- `waitAndHighlight(page, selector)` - 高亮显示元素 (headed 模式可见)
- `debugScreenshot(page, description)` - 保存带描述的截图
- `debugSelector(page, selector)` - 列出所有匹配元素的信息
- `elementExists/elementVisible()` - 安全检查元素 (不抛异常)
- `waitForToast(page, text)` - 等待并验证 Toast 消息
- `waitForLoadingComplete(page, selector)` - 等待加载完成

### 完整诊断清单

详见: [`apps/web/e2e/DEBUG_CHECKLIST.md`](file:///path/to/apps/web/e2e/DEBUG_CHECKLIST.md)

---

## 资源

- [Web Playwright 示例](examples/playwright-web.spec.ts)
- [API 集成测试示例](examples/api-integration.test.ts)
- [调试辅助函数库](file:///path/to/apps/web/e2e/helpers/debug.ts)
- [测试失败诊断清单](file:///path/to/apps/web/e2e/DEBUG_CHECKLIST.md)
