# 用户选片与交易

本功能包聚合用户小程序中“进相册、浏览、选片、加购、支付、下载、返修入口”的实现上下文。

## 功能边界

包含：

- 用户扫码或链接进入相册。
- 相册浏览、分类查看、高清预览和对比。
- 套餐权益展示、选片进度、加购触发。
- 购物车、订单提交、支付和高清下载。
- 已购照片的返修入口。

不包含：

- 商家后台的底片上传、相册管理、生产工单管理。
- 专家工作台的修图执行。
- 平台运营后台的审核、结算和质检。

## 所属产品端

- 用户小程序：`apps/user-miniapp`
- 服务端：`apps/server`
- API 契约：`packages/contracts`

## Source Docs

### 产品入口

- [产品总览](../../0-product-design/product-overview.md)
- [选片与用户交互](../../0-product-design/capabilities/functional-modules/selection-selection/index.md)
- [售卖与交易体系](../../0-product-design/capabilities/functional-modules/commerce-sales/index.md)
- [用户选片旅程](../../0-product-design/flows/user-journeys/customer/selection-journey.md)
- [用户售后旅程](../../0-product-design/flows/user-journeys/customer/after-sales-journey.md)
- [用户小程序 UI 设计](../../0-product-design/user-interfaces/phase-1/user-miniapp/design-spec.md)
- [二销用户小程序补充](../../0-product-design/user-interfaces/phase-1-secondary-sales/user-miniapp/ui-supplement.md)

### 领域与事件

- [统一语言](../../2-domain-model/ubiquitous-language.md)
- [用户选片领域](../../2-domain-model/customer-selection/domain.md)
- [用户选片购物流程](../../2-domain-model/customer-selection/shopping-flow.md)
- [销售交易领域](../../2-domain-model/sales-commerce/domain.md)
- [定价策略](../../2-domain-model/sales-commerce/pricing-strategy.md)
- [结算](../../2-domain-model/sales-commerce/settlement.md)
- [领域事件总览](../../2-domain-model/domain-events.md)

## 最小验收口径

- 用户小程序只承载用户选片与交易体验，不承载商家后台管理能力。
- 选片、加购、支付和下载状态应与 customer-selection、sales-commerce 领域模型一致。
- 涉及接口时，以 `packages/contracts/src/*.contract.ts` 为最高优先级。
- 修改后运行最小必要验证，并说明命令和结果。

## 已知冲突/待澄清

- 若套餐权益、加购规则、结算规则在产品文档与领域文档中不一致，应先指出冲突，再按事实来源优先级处理。
