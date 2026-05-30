# 商家增长与数据

本功能包聚合“商家小程序数据看板、二销数据、经营提醒、ROI 和轻量进度查看”的实现上下文。

## 功能边界

包含：

- 商家小程序数据看板。
- 订单与相册进度查看。
- 二销加购数据、转化率、客单价、ROI。
- 销售提醒、经营提醒、提现状态。
- 当前二销配置的查看和运营提示。

不包含：

- 商家后台的底片上传、批量管理、套餐深度配置和生产工单重操作。
- 用户小程序的支付与下载。
- 平台管理后台的全平台运营配置。

## 所属产品端

- 商家小程序：`apps/merchant-miniapp`
- 服务端：`apps/server`
- API 契约：`packages/contracts`

## Source Docs

### 产品入口

- [产品总览](../../0-product-design/product-overview.md)
- [数据分析](../../0-product-design/capabilities/functional-modules/data-analytics/index.md)
- [售卖与交易体系](../../0-product-design/capabilities/functional-modules/commerce-sales/index.md)
- [消息与通知](../../0-product-design/capabilities/functional-modules/message-notification/index.md)
- [商家营销活动配置流](../../0-product-design/flows/user-journeys/merchant/marketing-campaign.md)
- [商家小程序 UI 设计](../../0-product-design/user-interfaces/phase-1/merchant-miniapp/design-spec.md)
- [二销商家小程序补充](../../0-product-design/user-interfaces/phase-1-secondary-sales/merchant-miniapp/ui-supplement.md)
- [指标定义](../../9-appendix/metrics.md)
- [二销知识库](../../9-appendix/knowledge-base/secondary-sales/)

### 领域与事件

- [统一语言](../../2-domain-model/ubiquitous-language.md)
- [销售交易领域](../../2-domain-model/sales-commerce/domain.md)
- [定价策略](../../2-domain-model/sales-commerce/pricing-strategy.md)
- [结算](../../2-domain-model/sales-commerce/settlement.md)
- [领域事件总览](../../2-domain-model/domain-events.md)

## 最小验收口径

- 商家小程序应偏轻量经营查看和提醒，不承载底片批量管理等重操作。
- 指标口径应优先对照 `docs/9-appendix/metrics.md` 和数据分析产品文档。
- 涉及接口时，以 `packages/contracts/src/*.contract.ts` 为最高优先级。
- 修改后运行最小必要验证，并说明命令和结果。

## 已知冲突/待澄清

- 二销相关材料同时存在产品文档、UI 补充和知识库；实现时以产品总览、功能模块、UI spec 和契约为准，知识库只做策略背景。
