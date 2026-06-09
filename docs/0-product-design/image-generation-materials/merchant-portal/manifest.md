# Manifest: merchant-portal / image-generation-materials

## 生成信息

- 生成日期：`2026-05-31`
- 目标端：`merchant-portal`
- 目标用途：UI 生图知识包
- 适用模型：通用图像模型、`gpt-image`
- 输出目录：`docs/0-product-design/image-generation-materials/merchant-portal/`

## 输入来源

- `docs/00-ai-context/README.md`
- `docs/0-product-design/product-overview.md`
- `docs/0-product-design/lp-design-facts/global-ui.md`
- `docs/0-product-design/lp-design-facts/merchant-portal.md`
- `docs/3-technical-architecture/design-token-spec.md`
- `packages/tokens/src/tokens.json`
- `packages/lp-design/src/styles/generated/merchant-tokens.css`

## 覆盖范围

- 商家工作台的产品定位、角色和业务边界
- 商家工作台的信息架构与页面层级约束
- 商家工作台的视觉语言、中文系统约束与 merchant token 摘要
- 商家工作台的关键交互、状态规则与生图反模式
- 通用 UI 生图 Prompt 与 `gpt-image` 专属 Prompt

## 事实一致性检查

- 已保留“相册视图 / 相册详情属于订单详情子级内容”的事实
- 未新增事实源中不存在的一级导航
- 已强制简体中文系统约束
- 已使用当前 merchant theme token 的实际值生成视觉语言摘要

## 已知缺口

- 事实源未细化每个弹窗、抽屉和表格列的全部字段结构，因此当前更适合生成页面级高保真设计稿，不适合字段级逐项精确出图
- 事实源未给出完整页面的真实样例数据集，本次仅抽取核心指标与典型业务字段
- 当前知识包优先面向 light 模式 merchant 主题，未单独输出 dark 模式生图包

## 使用建议

- 如果图像模型把画面做成官网或海报，先补充 `negative-prompts.md`
- 如果图像模型把相册抬成一级导航，应先回到 `ui-facts/merchant-portal.md` 检查事实，再重新生成
- 如果只想快速出第一轮图，优先画概览、订单列表、订单详情、售卖管理、经营分析
