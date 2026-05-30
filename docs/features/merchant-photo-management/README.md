# 商家后台照片与相册管理

本功能包聚合“商家后台底片 / 相册 / 生产管理”的实现上下文。AI 实现相关功能时，应先确认目标是商家后台。

## 功能边界

包含：

- 底片管理
- 批量上传
- 相册管理
- 套餐配置
- 标准精修选片
- 生产工单管理

不包含：

- 商家小程序的数据看板、轻量进度查看、销售提醒。
- 用户小程序的选片、加购、支付和下载。
- 专家工作台的任务认领、语义修图和定稿提交。

## 所属产品端

- 商家后台 / 桌面后台：`apps/merchant-desktop`
- 服务端：`apps/server`
- API 契约：`packages/contracts`

## Source Docs

### 产品入口

- [产品总览](../../0-product-design/product-overview.md)
- [摄影资产管理](../../0-product-design/capabilities/functional-modules/photo-management/index.md)
- [商家业务生命周期](../../0-product-design/flows/user-journeys/merchant/business-lifecycle.md)
- [商家后台 UI 设计](../../0-product-design/user-interfaces/phase-1/merchant-portal/design-spec.md)

### 领域与事件

- [统一语言](../../2-domain-model/ubiquitous-language.md)
- [相册管理](../../2-domain-model/album-management/domain.md)
- [相册命令](../../2-domain-model/album-management/commands.md)
- [相册查询](../../2-domain-model/album-management/queries.md)
- [相册事件](../../2-domain-model/album-management/events.md)
- [修图生产](../../2-domain-model/retouching-production/domain.md)
- [修图生产流水线](../../2-domain-model/retouching-production/pipelines.md)
- [修图生产事件](../../2-domain-model/retouching-production/events.md)

## 最小验收口径

- 底片、相册、生产工单等重操作应落在商家后台。
- 涉及接口时，以 `packages/contracts/src/*.contract.ts` 为最高优先级。
- 涉及状态流转时，应对照相册管理与修图生产领域文档。
- 修改后运行最小必要验证，并说明命令和结果。

## 已知冲突/待澄清

- 当前代码可能仍含脚手架页面；实现前必须读取真实代码确认当前状态。
- 若 UI 文档、领域文档和契约字段不一致，以契约和当前代码为准，并同步提出文档修正。
