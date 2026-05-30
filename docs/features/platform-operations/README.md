# 平台运营

本功能包聚合“商家/专家审核、质检、分账、提现、通知、运营配置”的实现上下文。

## 功能边界

包含：

- 商家入驻审核。
- 专家认证审核。
- 双盲质检和质量争议处理。
- 订单、分账、提现和财务审核。
- 平台消息、通知和运营配置。
- 平台运营数据和销售管理支撑。

不包含：

- 商家后台的底片和相册重操作。
- 用户小程序的选片交易体验。
- 专家工作台的具体修图执行。

## 所属产品端

- 平台管理后台：`apps/admin-web`
- 服务端：`apps/server`
- API 契约：`packages/contracts`

## Source Docs

### 产品入口

- [产品总览](../../0-product-design/product-overview.md)
- [审批流程](../../0-product-design/capabilities/functional-modules/approval-workflow/index.md)
- [财务管理](../../0-product-design/capabilities/functional-modules/financial-management/index.md)
- [消息与通知](../../0-product-design/capabilities/functional-modules/message-notification/index.md)
- [数据分析](../../0-product-design/capabilities/functional-modules/data-analytics/index.md)
- [销售管理](../../0-product-design/capabilities/functional-modules/sales-management/index.md)
- [平台用户旅程](../../0-product-design/flows/user-journeys/platform/)
- [平台管理后台 UI 设计](../../0-product-design/user-interfaces/phase-1/platform-portal/design-spec.md)
- [平台小程序 UI 设计](../../0-product-design/user-interfaces/phase-1/platform-miniapp/design-spec.md)

### 领域与事件

- [统一语言](../../2-domain-model/ubiquitous-language.md)
- [销售交易领域](../../2-domain-model/sales-commerce/domain.md)
- [结算](../../2-domain-model/sales-commerce/settlement.md)
- [专家工作台领域](../../2-domain-model/expert-workspace/domain.md)
- [领域事件总览](../../2-domain-model/domain-events.md)

## 最小验收口径

- 平台运营功能应落在平台管理后台或服务端运营能力，不混入用户小程序。
- 财务和分账逻辑应对照 sales-commerce 领域模型与结算文档。
- 涉及接口时，以 `packages/contracts/src/*.contract.ts` 为最高优先级。
- 修改后运行最小必要验证，并说明命令和结果。

## 已知冲突/待澄清

- 对外宣传材料可用于理解价值表达，但不能覆盖产品、领域、契约和代码。
