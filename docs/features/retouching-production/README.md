# 修图生产

本功能包聚合“AI 初修、大师精修、专家工作台、生产流水线”的实现上下文。

## 功能边界

包含：

- 底片进入基础初修流水线。
- 标准精修资产生成。
- 大师精修任务创建、分发、认领、语义修图和定稿。
- 专家工作台的任务看板、语义指令和实时预览。
- 生产状态、失败处理和事件流转。

不包含：

- 商家后台的底片批量管理和相册运营。
- 用户小程序的选片、支付和下载。
- 平台财务分账和提现。

## 所属产品端

- 专家工作台：当前 UI 文档入口为 `docs/0-product-design/user-interfaces/phase-1/expert-station/design-spec.md`
- 商家后台生产管理：`apps/merchant-desktop`
- 服务端：`apps/server`
- API 契约：`packages/contracts`

## Source Docs

### 产品入口

- [产品总览](../../0-product-design/product-overview.md)
- [修图工作流程](../../0-product-design/capabilities/functional-modules/retouching-workflow/index.md)
- [摄影资产管理](../../0-product-design/capabilities/functional-modules/photo-management/index.md)
- [专家修图旅程](../../0-product-design/flows/user-journeys/expert/retouching-workflow.md)
- [专家工作台 UI 设计](../../0-product-design/user-interfaces/phase-1/expert-station/design-spec.md)
- [大师精修产品规格](../../0-product-design/user-interfaces/phase-1/expert-station/master-retouching-spec.md)
- [商家工作台 UI 事实源](../../0-product-design/ui-facts/merchant-portal.md)

### 领域与事件

- [统一语言](../../2-domain-model/ubiquitous-language.md)
- [修图生产领域](../../2-domain-model/retouching-production/domain.md)
- [修图生产流水线](../../2-domain-model/retouching-production/pipelines.md)
- [修图生产事件](../../2-domain-model/retouching-production/events.md)
- [专家工作台领域](../../2-domain-model/expert-workspace/domain.md)
- [语义指令](../../2-domain-model/expert-workspace/semantic-commands.md)
- [专家工作台事件](../../2-domain-model/expert-workspace/events.md)
- [领域事件总览](../../2-domain-model/domain-events.md)

## 最小验收口径

- AI 初修、标准精修、大师精修的状态和事件应与领域文档一致。
- 专家工作台只处理修图任务，不承载用户交易或商家经营管理。
- 涉及接口时，以 `packages/contracts/src/*.contract.ts` 为最高优先级。
- 修改后运行最小必要验证，并说明命令和结果。

## 已知冲突/待澄清

- 若“标准精修”和“大师精修”的入口、计费或状态在不同文档中描述不一致，应先对照统一语言和修图生产领域模型。
