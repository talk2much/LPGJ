# 商家小程序移动经营助手

本功能包聚合“商家小程序移动经营摘要、提醒、进度查看和状态确认”的实现上下文。

深度经营分析、二销漏斗、ROI 和转化趋势以商家后台为主承载；营销活动配置和策略配置也应在商家后台完成。

## 功能边界

包含：

- 移动端轻量看板。
- 订单与相册进度快速查看。
- 关键指标摘要。
- 销售提醒、经营提醒、提现状态。
- 营销活动和二销策略的状态提醒。
- 需要处理的任务提醒和异常提醒。

不包含：

- 底片上传、批量管理、套餐深度配置和生产工单等重操作。
- 商家后台的完整经营分析、二销漏斗、ROI、转化趋势、营销活动配置和策略配置。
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

- 商家小程序应偏移动端轻量查看、提醒和状态确认。
- 完整经营分析、二销 ROI、转化趋势、营销活动配置和策略配置应回到商家后台。
- 指标口径应优先对照 `docs/9-appendix/metrics.md` 和数据分析产品文档。
- 涉及接口时，以 `packages/contracts/src/*.contract.ts` 为最高优先级。
- 修改后运行最小必要验证，并说明命令和结果。

## 已知冲突/待澄清

- 二销相关材料同时存在产品文档、UI 补充和知识库；实现时以产品总览、功能模块、UI spec 和契约为准，知识库只做策略背景。
