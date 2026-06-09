---
title: Product Demo 规划
description: 旅拍管家跨端产品闭环 Demo 的范围、架构、场景和真实实现同步规则
tags: [product-demo, demo, page-planning, view-model]
version: 1.0.0
status: Review
author: Codex
last_updated: 2026-06-09
---

# Product Demo 规划

## 1. 结论

后续 Demo 应单独聚合到 `apps/product-demo`，用于展示旅拍管家的跨端产品闭环，不混入 `apps/admin-web` 或 `apps/merchant-desktop`。Demo 可以全流程可点，但必须是“页面 ViewModel + fixtures + 本地演示状态机”，不是提前实现真实业务。

本文件只规划 Demo，不创建 app、不写代码、不修改 contracts、不操作数据库。

主责 Skill：`$mmw-lu-ban-frontend-lead`  
协作 Skill：`$mmw-guan-zhong-product-lead`、`$mmw-zhang-zeduan-web-desktop-engineer`、`$mmw-wang-xizhi-ui-system-engineer`、`$mmw-bi-sheng-routing-form-engineer`

## 2. 输入依据

- [PC 产品分析与前端交接报告](./pc-product-analysis-handoff.md)
- [PC 页面拆分与前端交接](./pc-page-split.md)
- [lp-design 组件规划](./lp-design-component-plan.md)
- `docs/0-product-design/product-overview.md`
- `docs/features/merchant-photo-management/README.md`
- `docs/features/platform-operations/README.md`
- `docs/features/retouching-production/README.md`
- `docs/features/customer-selection-commerce/README.md`
- `docs/0-product-design/ui-facts/merchant-portal.md`
- `docs/0-product-design/user-interfaces/phase-1/platform-portal/design-spec.md`
- `packages/contracts/src/index.ts`

## 3. Demo 定位

`apps/product-demo` 是产品和前端协作的“可点击样板间”：

- 用于演示生产、销售、管理、平台运营闭环。
- 用于验证页面信息架构、状态流和组件复用。
- 用于沉淀页面 ViewModel、fixtures 和演示场景。
- 用于后续真实实现时校验 contracts/API 是否能映射到页面需要的数据。

不用于：

- 不作为真实后台实现。
- 不调用真实 API。
- 不写真实数据库。
- 不创建真实订单、生产工单、支付、提现或审核结果。
- 不把小程序真实运行方式改成 React；小程序只做手机框预览。

## 4. 推荐目录结构

```text
apps/product-demo/
  src/
    App.tsx
    routes.tsx
    demo-runtime/
      store.ts
      scenario-runner.ts
      reset-demo.ts
      mock-actions.ts
    fixtures/
      merchants.ts
      orders.ts
      albums.ts
      photos.ts
      production-orders.ts
      platform-operations.ts
      finance.ts
    view-models/
      merchant-dashboard.ts
      merchant-order-detail.ts
      merchant-analytics.ts
      platform-dashboard.ts
      platform-task-scheduling.ts
      platform-financial-audit.ts
    surfaces/
      merchant-desktop/
      platform-admin/
      expert-workstation-preview/
      user-miniapp-preview/
      merchant-miniapp-preview/
```

目录职责：

| 目录                        | 职责                                         | 不做什么                               |
| --------------------------- | -------------------------------------------- | -------------------------------------- |
| `demo-runtime`              | 本地演示状态机、场景推进、重置、mock actions | 不请求真实 API，不写 contracts         |
| `fixtures`                  | 静态业务样例数据                             | 不作为数据库 seed，不定义 API response |
| `view-models`               | 页面展示所需的数据形状和转换规则             | 不代表后端必须按此返回                 |
| `surfaces/merchant-desktop` | 商家桌面后台 Demo 页面                       | 不写真实 Electron 文件系统能力         |
| `surfaces/platform-admin`   | 平台后台 Demo 页面                           | 不写真实审核、调度、打款逻辑           |
| `*-preview`                 | 跨端预览和状态联动展示                       | 不替代真实小程序或专家工作台           |

## 5. Demo 全流程场景

### 5.1 商家生产到售卖闭环

目标：演示商家从待上传订单到相册售卖和经营分析复盘。

流程：

1. 商家进入概览，看到待上传任务。
2. 进入订单中心并筛选“待上传”。
3. 打开订单详情。
4. 模拟拖拽底片文件夹。
5. 照片网格出现 `RawPhoto` 缩略图和上传进度。
6. 星标 `MasterRetouch` 候选。
7. 候选数满足后点击确认启动。
8. 标准精修与大师精修双管线进入处理中。
9. 推进演示场景，生成 `StandardRetouch` 和部分 `MasterRetouch`。
10. 进入相册详情，查看 `SalesShelf`、访问、收藏、加购和 ROI。
11. 跳转经营分析，带当前相册筛选。
12. 从洞察建议跳转售卖管理，模拟调整二销策略。

必须覆盖：

- 候选数不足禁用。
- 单张上传失败和重试。
- 暂无分析数据空态。
- 策略未保存离开提醒。

### 5.2 平台调度与财务审核闭环

目标：演示平台运营对生产异常和资金审核的控制能力。

流程：

1. 平台运营进入运营大盘。
2. 点击积压任务进入任务调度台。
3. 筛选异常大师精修任务。
4. 打开任务详情抽屉。
5. 模拟更换专家或重新调度。
6. 回到运营大盘，积压任务数下降。
7. 进入财务审核。
8. 打开提现审核弹窗。
9. 选择通过或拒绝；拒绝时填写原因。
10. 提交后刷新提现状态和财务摘要。

必须覆盖：

- 调度失败重试。
- 强制完成二次确认。
- 拒绝原因必填。
- 提交中防重复点击。

### 5.3 跨端状态联动展示

目标：让演示者看到一个动作如何影响其他端的“可见状态”，但不实现真实端。

联动规则：

- 商家确认启动生产后，平台任务调度台出现对应 `ProductionOrder`。
- 生产管线推进后，用户小程序预览中的相册资产状态从处理中变为可选片。
- 用户小程序预览模拟支付后，商家经营分析的二销收入、加购转化率和相册 ROI 更新。
- 用户发起返修后，专家工作台预览出现返修任务，商家售后与返修页面出现只读记录。

边界：

- 用户小程序、商家小程序、专家工作台都只做预览，不改变真实小程序工程。
- 联动通过 demo store 完成，不通过 API、消息队列或数据库。

## 6. ViewModel 同步规则

Demo 定义的是页面 ViewModel，不是 API contract。

```text
产品文档 / UI facts
        ↓
Demo ViewModel + fixtures
        ↓
Product Demo 页面
        ↓
真实实现阶段
contracts / DB / service
        ↓
adapter / query hook
        ↓
同一套页面 ViewModel
```

同步要求：

- 每个 Demo 页面必须有对应 ViewModel 文件。
- ViewModel 字段以页面展示和交互需要命名，不直接复制数据库字段。
- fixtures 必须符合 ViewModel，不代表服务端 response。
- 真实实现阶段通过 adapter 将 contract response 转为 ViewModel。
- contract 落地后补对齐测试，验证真实 response 能转换为页面 ViewModel。
- 如果真实领域模型无法支撑 ViewModel 字段，回到产品/后端 Team 裁决，不在页面临时绕过。

## 7. 与真实实现的边界

| 主题     | Demo 做法                  | 真实实现做法                         |
| -------- | -------------------------- | ------------------------------------ |
| 数据来源 | fixtures + demo store      | contracts + API + query hook         |
| 状态推进 | scenario runner 手动推进   | 后端领域状态和事件驱动               |
| 上传     | 模拟文件夹、进度、失败重试 | Electron/浏览器上传能力 + 服务端存储 |
| 调度     | mock action 改本地任务状态 | 后端调度服务和专家任务状态           |
| 支付     | 模拟用户支付成功           | 微信支付和订单服务                   |
| 提现     | 模拟审核结果               | 财务审核、分账和打款流程             |
| 小程序   | 手机框预览                 | 原生微信小程序工程                   |
| 组件     | 消费 `lp-design`           | 真实 app 同样消费 `lp-design`        |

## 8. 路由和演示模式

推荐入口：

| 路由                          | 作用                 |
| ----------------------------- | -------------------- |
| `/`                           | Demo 总览和场景选择  |
| `/merchant/*`                 | 商家桌面后台 Demo    |
| `/platform/*`                 | 平台后台 Demo        |
| `/customer-preview/*`         | 用户小程序手机框预览 |
| `/merchant-miniapp-preview/*` | 商家小程序手机框预览 |
| `/expert-preview/*`           | 专家工作台预览       |

演示控制：

- 顶部提供场景选择器。
- 提供“重置演示数据”按钮。
- 提供“推进到下一阶段”按钮。
- 提供当前场景状态说明，但不在业务页面里写教学文案。
- Demo 页面可显示开发辅助面板；正式截图或评审模式应能隐藏辅助面板。

## 9. 组件使用策略

必须优先消费：

- `@lpgj/lp-design/base`
- `@lpgj/lp-design/business`
- `@lpgj/lp-design/templates`
- `@lpgj/lp-design/styles/merchant.css`
- `@lpgj/lp-design/styles/platform.css`

不能反向沉淀：

- Demo 状态机。
- fixtures。
- mock actions。
- 场景推进按钮。
- 演示说明面板。
- 为了 Demo 临时拼出的单页局部组件。

只有当一个组件同时满足以下条件，才可进入 `lp-design`：

- 跨 `platform-admin` 和 `merchant-desktop` 都有稳定复用。
- 状态清单完整。
- 不依赖 demo store。
- 不内置业务规则。
- 可以按组件测试规范写独立断言。

## 10. TDD 与验证计划

本文件不要求现在实施测试。后续创建 `apps/product-demo` 时建议：

- 页面行为测试选用 `15-1-frontend-testing-general-standard.md` + `15-3-web-page-behavior-testing-standard.md`。
- 组件测试仍归 `packages/lp-design`，选用 `15-1` + `15-2`。
- Demo runtime 可用 reducer/store 单元测试覆盖场景推进。
- E2E 只覆盖关键演示路径：商家生产到售卖闭环、平台调度与财务审核闭环、跨端状态联动。

建议验证命令：

```bash
pnpm --filter @lpgj/lp-design test
pnpm --filter @lpgj/product-demo build
pnpm test:frontend
```

说明：`@lpgj/product-demo` 只有在后续创建 `apps/product-demo/package.json` 后才运行。

## 11. 产品验收用例草案

### 11.1 商家生产到经营分析 Demo

| 字段       | 内容                                                                                       |
| ---------- | ------------------------------------------------------------------------------------------ |
| 用例标题   | 演示商家从待上传订单启动生产，并在经营分析复盘相册二销表现                                 |
| 目标角色   | 商家老板、门店运营、产品评审人                                                             |
| 所属端     | `apps/product-demo`                                                                        |
| 业务入口   | Demo 总览 > 商家生产到售卖闭环                                                             |
| 前置条件   | Demo 数据处于初始状态，存在待上传订单                                                      |
| 操作步骤   | 进入商家概览；打开待上传订单；模拟上传底片；星标大师候选；确认启动；推进生产；查看经营分析 |
| 期望结果   | 商家端展示订单、生产、相册和经营分析状态联动                                               |
| 边界断言   | 候选不足时不能启动；Demo 不调用真实上传和 API                                              |
| 异常断言   | 上传失败可重试；暂无数据有空态动作                                                         |
| 不覆盖范围 | 不验证真实文件、数据库、支付、API 和小程序运行态                                           |
| 交接给     | 鲁班、张择端、王羲之、毕昇                                                                 |

### 11.2 平台调度与财务审核 Demo

| 字段       | 内容                                                                     |
| ---------- | ------------------------------------------------------------------------ |
| 用例标题   | 演示平台运营处理积压任务并审核提现                                       |
| 目标角色   | 平台运营、平台财务、产品评审人                                           |
| 所属端     | `apps/product-demo`                                                      |
| 业务入口   | Demo 总览 > 平台调度与财务审核闭环                                       |
| 前置条件   | Demo 数据中存在积压任务和待审核提现                                      |
| 操作步骤   | 进入运营大盘；打开任务调度台；重新调度任务；进入财务审核；通过或拒绝提现 |
| 期望结果   | 积压任务、提现状态和财务摘要在 Demo 内联动变化                           |
| 边界断言   | 强制完成需二次确认；拒绝提现需原因；Demo 不写真实账务                    |
| 异常断言   | 调度失败和审核提交失败均保留上下文并提供重试                             |
| 不覆盖范围 | 不验证真实调度算法、专家分配、分账、打款、数据库写入                     |
| 交接给     | 鲁班、张择端、王羲之、毕昇、后端 Team 后续做真实实现 adapter 时参考      |

## 12. 最小验证

建议验证：

```bash
rg "apps/product-demo|ViewModel|fixtures|demo-runtime|真实实现|contracts|Demo 专属状态机" docs/0-product-design/page-planning/product-demo-plan.md
```

验收口径：

- Demo 与真实 app 边界明确。
- 全流程 Demo 覆盖生产、销售、管理和平台运营闭环。
- ViewModel 与 contracts/API 的后续同步规则明确。
- Demo 专属状态机不进入 `lp-design`。
