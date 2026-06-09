---
title: PC 页面拆分与前端交接
description: 鲁班前端 Lead 面向 Web、Electron 页面工程与路由表单专项的页面拆分计划
tags: [frontend, page-planning, admin-web, merchant-desktop, electron]
version: 1.0.0
status: Review
author: Codex
last_updated: 2026-06-09
---

# PC 页面拆分与前端交接

## 1. 结论

本文件承接 [PC 产品分析与前端交接报告](./pc-product-analysis-handoff.md)，用于拆分 `apps/admin-web` 和 `apps/merchant-desktop` 的页面、路由、状态和局部组件边界。本轮只做规划，不做页面实现，不做 Demo。

主责 Skill：`$mmw-lu-ban-frontend-lead`  
协作 Skill：`$mmw-zhang-zeduan-web-desktop-engineer`、`$mmw-bi-sheng-routing-form-engineer`、`$mmw-wang-xizhi-ui-system-engineer`

当前代码状态：

- `apps/admin-web/src/App.tsx` 是 API hello 探活壳层。
- `apps/merchant-desktop/src/App.tsx` 是 Electron renderer、Tailwind 和主题切换壳层。
- `packages/contracts/src/index.ts` 当前只有 `/api/v1/hello`，没有业务页面接口。

## 2. 页面拆分原则

- Web/Admin/Electron 页面统一使用 React、Tailwind CSS v4 和 `@lpgj/lp-design`。
- 页面消费页面 ViewModel，不直接把 Demo fixture、API response 或数据库模型写成页面字段事实。
- 页面级数据请求、权限、路由、筛选、表单提交和错误映射留在 app 内 page hook 或 feature 模块。
- 共享布局、表格壳、状态组件、抽屉模板和指标展示可以进入 `lp-design`；只服务单页的业务块留在页面目录。
- 平台后台和商家后台都采用高密度 B 端布局，不做营销式 hero 或装饰卡片堆叠。

## 3. `apps/admin-web` 页面拆分

### 3.1 路由结构建议

| 路由                     | 页面         | 页面目标                                       | 关键下游                         |
| ------------------------ | ------------ | ---------------------------------------------- | -------------------------------- |
| `/`                      | 运营大盘     | 查看平台健康度、积压任务、待审核提现和异常告警 | 任务调度台、财务审核、风控中心   |
| `/merchants`             | 商户管理列表 | 检索、筛选、查看和冻结/下线商户                | 商户详情、冻结确认               |
| `/merchants/:merchantId` | 商户详情     | 查看商户资料、状态、经营摘要和风险记录         | 编辑、冻结/解冻、下线            |
| `/experts`               | 专家管理列表 | 管理专家状态、技能标签和绩效摘要               | 专家详情、启停用                 |
| `/experts/:expertId`     | 专家详情     | 查看专家任务历史、绩效和收入摘要               | 编辑、停用/启用                  |
| `/task-scheduling`       | 任务调度台   | 处理大师精修、返修、失败和超时任务             | 任务详情抽屉、更换专家、重新调度 |
| `/sales`                 | 销售管理列表 | 管理销售人员、区域和业绩                       | 销售详情                         |
| `/sales/:salesId`        | 销售详情     | 查看关联商户、业绩统计和状态                   | 编辑、停用/启用                  |
| `/financial-audit`       | 财务审核     | 审核提现、查看平台财务大盘                     | 审核弹窗、流水详情抽屉           |
| `/risk-control`          | 风控中心     | 处理客诉、风险预警和数据分析                   | 客诉详情、处理弹窗、分配弹窗     |
| `/settings`              | 系统设置     | 管理运营配置和系统参数                         | 配置表单                         |

### 3.2 页面说明

| 页面         | 主区域                                                    | 操作区                                 | 反馈区                                 | 状态要求                                      |
| ------------ | --------------------------------------------------------- | -------------------------------------- | -------------------------------------- | --------------------------------------------- |
| 运营大盘     | GMV、活跃商户、活跃专家、积压任务、待审核提现、异常任务表 | 时间范围、跳转卡片、刷新               | 顶部告警、加载失败提示                 | Loading、Error、Success                       |
| 商户管理列表 | 筛选栏、商户表格、状态标签、操作列                        | 新建、导出、查看、冻结/解冻、下线      | 确认弹窗、toast、空态引导              | Loading、Empty、Error、Disabled、Submitting   |
| 商户详情     | 基础信息、经营摘要、风险记录、账户状态                    | 编辑、冻结/解冻、下线                  | 详情加载失败、危险操作确认             | Loading、Error、Readonly、Submitting          |
| 专家管理列表 | 技能筛选、专家表格、任务完成数、好评率                    | 新建、导出、查看、启停用               | 二次确认、空态引导                     | Loading、Empty、Error、Disabled、Submitting   |
| 任务调度台   | 组合筛选、任务表格、异常原因、当前专家                    | 更换专家、重新调度、强制完成、批量操作 | 专家选择弹窗、强制完成确认、失败重试   | Loading、Empty、Error、Disabled、Submitting   |
| 销售管理     | 销售表格、区域、关联商户数、业绩                          | 新建、导出、查看、启停用               | 二次确认、空态引导                     | Loading、Empty、Error、Submitting             |
| 财务审核     | 提现审核 tab、财务大盘 tab、提现申请表格                  | 审核、查看详情、筛选、导出             | 审核弹窗、拒绝原因校验、提交失败       | Loading、Empty、Error、Disabled、Submitting   |
| 风控中心     | 客诉列表、数据分析、风险预警                              | 处理、跟进、分配、查看详情             | 处理弹窗、负责人选择弹窗、风险详情抽屉 | Loading、Empty、Error、Disabled、Submitting   |
| 系统设置     | 配置分组、参数说明、变更记录                              | 保存、重置、离开确认                   | 保存栏错误、未保存提醒                 | Loading、Error、Disabled、Submitting、Success |

### 3.3 路由与表单专项

交给 `$mmw-bi-sheng-routing-form-engineer` 的事项：

- 商户、专家、销售列表的筛选条件进入 URL query，刷新后保留筛选。
- 财务审核、风控处理、任务调度操作必须防重复提交。
- 拒绝提现、处理客诉、强制完成任务必须有必填原因和提交失败回退。
- 危险操作使用确认弹窗，不允许用 toast 替代确认。
- 合同未补齐前，只能定义页面 ViewModel 和表单需求，不能编写真实 API schema。

## 4. `apps/merchant-desktop` 页面拆分

### 4.1 路由结构建议

| 路由                            | 页面       | 页面目标                                               | 关键下游                     |
| ------------------------------- | ---------- | ------------------------------------------------------ | ---------------------------- |
| `/`                             | 概览       | 查看今日订单、待处理任务、账户余额、累计营收和二销摘要 | 订单中心、经营分析、财务结算 |
| `/orders`                       | 订单列表   | 检索订单并定位待上传、修图中、售后中订单               | 订单详情                     |
| `/orders/:orderId`              | 订单详情   | 单个订单全生命周期管理枢纽                             | 上传分流、生产进度、相册视图 |
| `/orders/:orderId/album`        | 相册视图   | 查看订单相册状态、资产概览和生产进度                   | 相册详情、经营分析           |
| `/orders/:orderId/album/detail` | 相册详情   | 查看照片资产、销售货架和相册表现                       | 照片对比抽屉、经营分析       |
| `/sales-management`             | 售卖管理   | 配置套餐、二销定价、营销活动和策略模拟                 | 固定保存栏                   |
| `/analytics`                    | 经营分析   | 复盘二销漏斗、ROI、趋势、照片热力墙和相册排行          | 售卖管理                     |
| `/production-orders`            | 生产工单   | 监控标准精修和大师精修生产状态                         | 历史抽屉、异常处理           |
| `/after-sales`                  | 售后与返修 | 只读查看用户反馈和平台处理进度                         | 反馈详情、关联订单           |
| `/finance`                      | 财务结算   | 查看余额、冻结金额、流水和提现                         | 提现表单、流水详情抽屉       |
| `/settings`                     | 设置       | 店铺信息、子账号和账号安全                             | 设置表单                     |

### 4.2 页面说明

| 页面       | 主区域                                                     | 操作区                                         | 反馈区                                 | 状态要求                                             |
| ---------- | ---------------------------------------------------------- | ---------------------------------------------- | -------------------------------------- | ---------------------------------------------------- |
| 概览       | KPI 指标条、任务队列、7 天趋势、二销摘要、通知中心         | 上传底片、创建套餐、配置营销活动、查看二销漏斗 | 任务告警、加载失败                     | Loading、Empty、Error、Success                       |
| 订单列表   | 搜索、状态标签页、筛选栏、高密度订单表格                   | 查看详情、上传底片、查看进度                   | 空态跳售卖管理、错误重试               | Loading、Empty、Error、Disabled                      |
| 订单详情   | 基础信息、底片上传区、照片网格、固定配额工具栏、双管线进度 | 上传底片、星标大师候选、确认启动、查看相册     | 上传失败、候选数不足禁用说明、成功反馈 | Loading、Empty、Error、Disabled、Submitting、Success |
| 相册视图   | 相册摘要、资产概览、生产进度、用户选片表现摘要             | 查看相册详情、查看经营分析                     | 暂无售卖数据提示                       | Loading、Empty、Error                                |
| 相册详情   | 照片资产分层、销售货架、访问/收藏/加购/ROI                 | 照片对比、查看热力表现、跳经营分析             | 详情抽屉、空态                         | Loading、Empty、Error                                |
| 售卖管理   | 套餐管理、二销定价、阶梯折扣、营销活动、策略模拟           | 保存策略、重置、离开确认                       | 固定保存栏、校验错误                   | Loading、Error、Disabled、Submitting、Success        |
| 经营分析   | 二销漏斗、ROI 指标、趋势图、照片热力墙、相册排行、洞察建议 | 时间筛选、相册筛选、跳配置动作                 | 暂无分析数据、图表加载失败             | Loading、Empty、Error、Success                       |
| 生产工单   | 状态标签页、双管线任务表、异常提示                         | 重试、联系平台、查看失败原因                   | 历史抽屉、异常详情                     | Loading、Empty、Error、Disabled、Submitting          |
| 售后与返修 | 售后列表、用户标注图片、文字意见、处理记录、状态时间线     | 查看关联订单                                   | 只读提示、无售后空态                   | Loading、Empty、Error、Readonly                      |
| 财务结算   | 资产概览、收支明细、提现流程                               | 申请提现、导出明细、查看单笔流水               | 冻结原因、提现失败、预计到账           | Loading、Empty、Error、Disabled、Submitting、Success |
| 设置       | 店铺信息、子账号、账号安全                                 | 保存、重置、添加子账号                         | 未保存提醒、错误反馈                   | Loading、Error、Disabled、Submitting、Success        |

### 4.3 Electron 专属交互边界

Electron 可强化：

- 文件夹拖拽上传入口。
- 本地文件扫描过程展示。
- 单张底片上传进度、失败重试和上传未完成禁用原因。
- 弱网或离线提示。

Electron 不做：

- 不在本轮规划真实本地文件系统能力。
- 不把上传运行时写入 `lp-design`。
- 不改变商家后台与平台后台职责边界。

## 5. 页面局部组件与共享组件边界

| 归属                             | 组件或模块                                                                                | 说明                             |
| -------------------------------- | ----------------------------------------------------------------------------------------- | -------------------------------- |
| `lp-design/base`                 | `EmptyState`、`ErrorState`、`StatusBadge`、`ConfirmDialog`、`FilterBar`、`FixedActionBar` | 跨端稳定通用，承载基础状态和交互 |
| `lp-design/business`             | 指标条、实体表格壳、照片资产网格、上传区、配额工具栏、管线进度、财务摘要、审核弹窗        | 跨平台后台与商家后台复用         |
| `lp-design/templates`            | 工作台骨架、列表页模板、详情工作区模板、分析页模板、设置页模板                            | 提供页面结构，不承载业务状态机   |
| `apps/admin-web` 页面目录        | 商户详情、专家详情、任务调度具体表格、风控处理局部面板                                    | 平台后台专属，不上移             |
| `apps/merchant-desktop` 页面目录 | 订单详情编排、相册表现局部区、售卖策略模拟局部区                                          | 商家后台专属，不上移             |

## 6. TDD 与验证计划

本轮不实现页面，因此只记录后续实现前的测试计划。

页面实现时：

- 选用规范：`15-1-frontend-testing-general-standard.md` + `15-3-web-page-behavior-testing-standard.md`。
- 测试层级：Vitest + jsdom + Testing Library，必要时补 Playwright E2E。
- 测试位置：`apps/admin-web/src/**/*.test.tsx`、`apps/merchant-desktop/src/**/*.test.tsx`。
- 失败路径：数据加载失败、空态、提交失败、重复提交、禁用原因、筛选保留失败。
- 成功路径：路由跳转、筛选、详情打开、弹窗提交、抽屉关闭、状态反馈。
- 验证命令：`pnpm --filter admin-web build`、`pnpm --filter merchant-desktop build`、`pnpm test:frontend`、`pnpm lint`。

组件实现时：

- 选用规范：`15-1-frontend-testing-general-standard.md` + `15-2-web-component-testing-standard.md`。
- 测试位置：`packages/lp-design/src/base/*.test.tsx`、`packages/lp-design/src/business/*.test.tsx`、`packages/lp-design/src/templates/*.test.tsx`。
- 验证命令：`pnpm --filter @lpgj/lp-design test`。

## 7. 最小验证

建议验证：

```bash
rg "底片上传|经营分析|财务审核|任务调度|lp-design|Demo" docs/0-product-design/page-planning
```

验收口径：

- 页面拆分覆盖平台运营和商家经营两个 PC 端。
- `admin-web` 没有商家底片和相册重操作。
- `merchant-desktop` 没有平台审核、全平台调度和风控配置。
- Demo 明确延后，不进入本轮页面或组件规划实施。
- 后续如需 Demo，应单独进入 `apps/product-demo` 规划，不混入真实 app 页面拆分。
