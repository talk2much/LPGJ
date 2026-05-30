# 00 Context: 商家工作台

## Product Surface

商家工作台是旅拍管家的桌面端商家后台，服务独立摄影师、旅拍机构老板、门店运营人员和负责上传/交付的店员。它不是移动端轻量助手，而是完整经营中心。

## Product Role

商家工作台承担四类核心职责：

1. 管理订单、相册、底片和生产工单。
2. 配置套餐、营销活动和二销策略。
3. 查看完整经营数据、二销 ROI、转化趋势和相册表现。
4. 处理财务结算、提现、消息和只读售后进度。

## Target Users

- **商家老板**：关注营收、转化、账户余额、套餐策略、营销 ROI。
- **门店运营**：关注订单状态、底片上传、相册交付、待处理任务。
- **摄影师/上传人员**：关注底片批量上传、大师精修候选选择、生产进度。
- **财务人员**：关注账户余额、冻结金额、入账流水、提现。

## Source Feature Packets

- `docs/features/merchant-photo-management/README.md`
- `docs/features/merchant-growth-analytics/README.md`
- `docs/features/customer-selection-commerce/README.md`
- `docs/features/retouching-production/README.md`

## Product Boundaries

Included:

- 底片管理、批量上传、相册管理、套餐配置。
- 营销活动配置、二销策略配置、策略模拟。
- 标准精修选片、生产工单管理、双管线进度查看。
- 完整经营数据看板、二销漏斗、ROI、客单价、转化趋势、相册表现。
- 财务结算、提现、账户余额、收支明细。
- 售后/返修只读查看。

Excluded:

- 用户小程序的选片支付体验。
- 专家工作台的修图编辑器。
- 平台管理后台的商家审核、专家审核和全平台运营配置。
- 商家小程序的移动端轻量提醒形态。

## Prototype Goals

- 验证商家后台是否能同时承载“生产管理”和“经营分析”，不显得割裂。
- 验证底片上传、精修分流和生产进度是否有清晰的操作路径。
- 验证营销活动配置和二销策略配置是否应与数据看板形成闭环。
- 验证首页是否能成为真正的经营驾驶舱，而不是静态指标墙。
