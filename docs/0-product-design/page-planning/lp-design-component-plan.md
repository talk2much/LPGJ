---
title: lp-design 组件规划
description: 王羲之设计系统工程师面向 Web/Admin/Electron 的组件与模板规划
tags: [lp-design, component-plan, design-system, frontend]
version: 1.0.0
status: Review
author: Codex
last_updated: 2026-06-09
---

# lp-design 组件规划

## 1. 结论

`packages/lp-design` 继续保持 `base / business / templates` 三层。本文档记录组件职责、复用边界和验收口径；当前本轮规划组件已进入实现范围，但仍不改 token，不做 Demo。

产品侧组件需求说明见 [lp-design 组件需求说明](./lp-design-component-requirements.md)。后续公共组件实现必须先能追溯到该需求说明或等价页面说明，再进入组件 API、TSDoc 和测试断言设计。

主责 Skill：`$mmw-wang-xizhi-ui-system-engineer`  
协作 Skill：`$mmw-lu-ban-frontend-lead`、`$mmw-zhang-zeduan-web-desktop-engineer`、`$mmw-bi-sheng-routing-form-engineer`

当前包状态：

- `base` 已有 Button、Badge、Card、Dialog、Drawer、Input、Select、Table、Tabs、Tooltip 等基础组件。
- `business` 已承载 MetricStrip、EntityTableShell、PhotoAssetGrid、UploadDropzone、QuotaActionBar、PipelineProgress、AlbumSummaryPanel、FunnelInsight、MoneySummary、AuditDecisionDialog、RiskSeverityBadge。
- `templates` 已承载 WorkbenchShell、ListPageTemplate、DetailWorkspaceTemplate、AnalyticsPageTemplate、SettingsPageTemplate。
- Web/Admin/Electron 样式入口已有 `styles/merchant.css`、`styles/platform.css`、`styles/expert.css`。

## 2. 规划原则

- 组件不请求 API。
- 组件不内置权限、计费、订单状态机、审核规则或上传运行时。
- 组件 props 使用页面业务语义，但不暴露内部 DOM 和样式细节。
- 页面负责数据编排、动作注入、禁用原因、提交反馈和错误映射。
- 表单字段视觉可复用，字段 schema、校验、提交状态和接口错误映射归页面或 `$mmw-bi-sheng-routing-form-engineer`。
- Demo 专属状态机、fixtures 和 mock actions 不进入 `lp-design`。
- 只有跨 `apps/admin-web` 和 `apps/merchant-desktop` 稳定复用的能力进入 `lp-design`；单页局部组件留在 app 内。

## 3. `base` 层规划

| 组件             | 业务目标                           | 适用场景                                       | 关键 API                                                                       | 状态                                        | 不做什么                         |
| ---------------- | ---------------------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------- | -------------------------------- |
| `IconButton`     | 让图标操作具备可访问名称和稳定尺寸 | 表格行操作、抽屉关闭、工具栏按钮               | `label`、`icon`、`variant`、`disabledReason`、`onClick`                        | Default、Hover、Focus、Disabled、Loading    | 不内置业务动作                   |
| `EmptyState`     | 统一空态说明和下一步动作           | 暂无订单、暂无底片、暂无营销活动、暂无风险预警 | `title`、`description`、`actionLabel`、`onAction`、`illustration`              | Default、Compact                            | 不决定跳转目标                   |
| `ErrorState`     | 统一错误对象、原因和重试入口       | 页面加载失败、表格加载失败、上传失败摘要       | `title`、`reason`、`retryLabel`、`onRetry`                                     | Default、Inline、Panel                      | 不捕获异常，不做日志上报         |
| `ConfirmDialog`  | 统一危险操作和二次确认             | 冻结商户、下线商户、强制完成任务、批量删除     | `title`、`description`、`confirmLabel`、`variant`、`isSubmitting`、`onConfirm` | Open、Submitting、Error、Disabled           | 不判断权限，不执行 API           |
| `StatusBadge`    | 统一紧凑状态标签                   | 订单、相册、生产、售后、审核、风险状态         | `status`、`tone`、`label`、`description`                                       | Default、WithTooltip                        | 不内置状态机                     |
| `FilterBar`      | 统一高密度筛选工具条布局           | 订单、商户、专家、任务、财务、风控列表         | `fields`、`activeFilters`、`onChange`、`onReset`                               | Default、Collapsed、Loading、Disabled       | 不定义字段 schema，不写 URL 同步 |
| `FixedActionBar` | 统一固定保存栏和配额工具栏结构     | 售卖策略保存、底片候选配额、批量操作           | `summary`、`primaryAction`、`secondaryActions`、`error`                        | Default、Dirty、Submitting、Disabled、Error | 不管理表单 dirty 状态            |

## 4. `business` 层规划

| 组件                  | 业务目标                                                     | 主要内容                                       | 关键交互                     | 复用范围                               | 不做什么                       |
| --------------------- | ------------------------------------------------------------ | ---------------------------------------------- | ---------------------------- | -------------------------------------- | ------------------------------ |
| `MetricStrip`         | 展示高密度经营或平台指标                                     | 指标名、数值、趋势、单位、跳转动作             | 点击指标进入相关页面         | 概览、运营大盘、财务大盘、经营分析     | 不计算指标                     |
| `EntityTableShell`    | 提供列表页表格外壳                                           | 标题、筛选、批量操作、表格、分页、空态         | 行 hover 操作、批量操作展示  | 商户、专家、订单、任务、财务、风控列表 | 不定义列业务含义               |
| `PhotoAssetGrid`      | 展示 `RawPhoto`、`StandardRetouch`、`MasterRetouch` 资产网格 | 缩略图、资产类型、上传状态、选中态、星标       | 多选、星标、打开预览         | 订单详情、相册详情、照片热力墙         | 不上传文件，不决定资产状态     |
| `UploadDropzone`      | 展示上传入口、单图进度和失败重试入口                         | 拖拽区、文件夹选择、进度列表、错误摘要         | 选择文件、重试、移除失败项   | 商家订单详情                           | 不访问真实文件系统，不执行上传 |
| `QuotaActionBar`      | 展示候选配额和启动条件                                       | 已选大师候选、需选数量、上传完成数、禁用原因   | 确认启动、查看缺口 tooltip   | 商家订单详情                           | 不判断套餐权益，不发起生产     |
| `PipelineProgress`    | 展示标准精修和大师精修双管线状态                             | 节点、状态、预计完成时间、异常原因             | 打开历史抽屉、查看失败原因   | 订单详情、生产工单、相册视图           | 不推进状态机                   |
| `AlbumSummaryPanel`   | 展示相册生命周期和经营摘要                                   | 相册状态、有效期、资产数量、访问/收藏/加购/ROI | 跳相册详情、跳经营分析       | 相册视图、订单详情                     | 不聚合统计                     |
| `FunnelInsight`       | 展示漏斗层级、流失原因和建议动作                             | 漏斗步骤、转化率、流失原因、建议               | 点击步骤联动明细或跳配置     | 经营分析、平台数据分析                 | 不生成洞察算法                 |
| `MoneySummary`        | 展示余额、冻结、待结算和收入摘要                             | 金额、状态、冻结原因、动作                     | 申请提现、查看明细           | 财务结算、财务审核                     | 不处理资金规则                 |
| `AuditDecisionDialog` | 展示审核对象和通过/拒绝决策                                  | 对象摘要、决策选项、原因输入、风险提示         | 通过、拒绝、提交中、失败重试 | 财务审核、商户审核、专家审核           | 不执行审核 API，不决定审核规则 |
| `RiskSeverityBadge`   | 标准化风险严重程度展示                                       | 严重程度、责任方、处理时限                     | tooltip 解释风险             | 风控中心、商户详情、运营大盘           | 不计算风险等级                 |

## 5. `templates` 层规划

| 模板                      | 业务目标                   | 结构                                             | 使用页面                               | 不做什么                 |
| ------------------------- | -------------------------- | ------------------------------------------------ | -------------------------------------- | ------------------------ |
| `WorkbenchShell`          | 统一 PC 后台骨架           | Sidebar、Header、Breadcrumb、Content、全局反馈区 | `admin-web`、`merchant-desktop`        | 不定义具体导航权限       |
| `ListPageTemplate`        | 统一列表页信息结构         | 页面标题、说明、筛选、操作条、表格、分页、空态   | 商户、专家、订单、任务、风控、财务列表 | 不定义表格列和查询       |
| `DetailWorkspaceTemplate` | 统一详情页和右侧上下文布局 | 面包屑、摘要区、tabs/sections、右侧抽屉插槽      | 订单详情、商户详情、专家详情、相册详情 | 不编排业务状态           |
| `AnalyticsPageTemplate`   | 统一分析页结构             | 指标区、筛选区、图表区、明细区、洞察区           | 经营分析、运营大盘、风控数据分析       | 不计算图表数据           |
| `SettingsPageTemplate`    | 统一配置页结构             | 分组列表、表单区、固定保存栏、变更提示           | 售卖管理、系统设置、店铺设置           | 不管理表单 schema 和提交 |

## 6. 表单与路由交接

交给 `$mmw-bi-sheng-routing-form-engineer`：

- `FilterBar` 的字段 schema、URL query 同步、清空规则和刷新保留策略。
- `FixedActionBar` 的 dirty 判断、离开确认、保存中、重复提交防护。
- `AuditDecisionDialog` 的通过/拒绝字段、拒绝原因必填、提交失败回退。
- 财务提现金额格式、范围、冻结原因、不可提现禁用逻辑。
- 售卖管理中套餐、二销定价、阶梯折扣、营销活动的字段 schema 和校验。

## 7. 组件验收样例

### 7.1 `QuotaActionBar`

- Default：显示“已选大师候选 3 / 5，上传完成 120 / 120”。
- Disabled：候选数不足时主按钮禁用，tooltip 显示“还需选择 2 张大师精修候选”。
- Submitting：点击确认启动后按钮进入提交中，避免重复点击。
- Error：启动失败时在工具栏内显示失败原因和重试入口。
- 不覆盖：不验证真实生产工单创建和套餐权益计算。

### 7.2 `AuditDecisionDialog`

- Default：展示审核对象、金额或对象摘要、通过/拒绝选项。
- Validation：拒绝时必须填写原因。
- Submitting：提交中禁用确认按钮。
- Error：提交失败保留用户输入并显示重试入口。
- 不覆盖：不执行真实审核 API，不写资金或权限规则。

### 7.3 `EntityTableShell`

- Default：展示标题、筛选、表格、分页和行内操作插槽。
- Empty：没有数据时展示下一步动作。
- Loading：表格骨架尺寸与最终行高一致。
- Error：展示失败对象、原因和重试入口。
- 不覆盖：不定义业务列，不绑定远程查询。

## 8. TDD 计划

本轮不实现组件，因此只记录后续实现前的 TDD 要求。

- 选用规范：`15-1-frontend-testing-general-standard.md` + `15-2-web-component-testing-standard.md`。
- 测试层级：Vitest、jsdom、Testing Library、jest-dom、user-event。
- 测试位置：
  - `packages/lp-design/src/base/*.test.tsx`
  - `packages/lp-design/src/business/*.test.tsx`
  - `packages/lp-design/src/templates/*.test.tsx`
- 失败路径：
  - disabled reason 不可感知。
  - icon button 缺少可访问名称。
  - 弹窗提交中可重复点击。
  - 空态没有下一步动作。
  - 错误态没有失败对象、原因或重试入口。
- 成功路径：
  - 默认渲染。
  - 键盘可访问。
  - 事件回调触发。
  - Loading、Empty、Error、Disabled、Selected、Readonly 状态可见。
  - Portal 组件通过真实 trigger 打开和关闭。
- 验证命令：`pnpm --filter @lpgj/lp-design test`、`pnpm test:frontend`。

## 9. 最小验证

建议验证：

```bash
rg "IconButton|UploadDropzone|AuditDecisionDialog|WorkbenchShell|Demo" docs/0-product-design/page-planning/lp-design-component-plan.md
rg "组件需求说明|产品验收用例草案|不应内置的业务规则" docs/0-product-design/page-planning/lp-design-component-requirements.md
```

验收口径：

- 组件职责单一，API 可被页面自然使用。
- 组件状态完整，含 Loading、Empty、Error、Disabled、Selected/Active、Readonly。
- 明确哪些逻辑不进入组件。
- Demo 专属状态机没有进入 `lp-design` 规划。
- 后续 `apps/product-demo` 只能消费 `lp-design` 组件，不反向把演示状态机沉淀为设计系统能力。
