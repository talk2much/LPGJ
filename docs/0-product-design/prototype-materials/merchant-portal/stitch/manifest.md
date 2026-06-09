# Manifest: merchant-portal / stitch

## 生成信息

- 生成日期：`2026-05-31`
- 目标端：`merchant-portal`
- 目标工具：`Google Stitch`
- 输出目录：`docs/0-product-design/prototype-materials/merchant-portal/stitch/`

## 输入来源

- `docs/00-ai-context/README.md`
- `docs/0-product-design/lp-design-facts/global-ui.md`
- `docs/0-product-design/lp-design-facts/merchant-portal.md`
- `docs/0-product-design/prototype-adapters/stitch.md`
- `docs/3-technical-architecture/design-token-spec.md`
- `packages/tokens/src/tokens.json`
- `packages/lp-design/src/styles/generated/merchant-tokens.css`

## 覆盖范围

本次输出覆盖以下内容：

- 商家工作台的产品定位与边界
- 商家工作台的信息架构和页面层级
- Stitch 所需的页面清单、流程、状态、交互和文案约束
- 来自 merchant 主题 token 的视觉语言摘要
- 中文系统、本地化和反模式约束

## 事实一致性检查

- 已按 `merchant-portal.md` 保留“相册视图 / 相册详情属于订单详情子级内容”的事实
- 未新增事实源中不存在的一级导航
- 已按全局事实源保留简体中文系统约束
- 已使用当前 merchant 主题 token 的实际值摘要生成视觉语言说明

## 已知缺口

- 事实源未细化每个页面中的所有字段级表头和每个弹窗字段结构，本次材料按端级事实保留到页面区域级别
- 事实源未给出每个页面的完整示例数据集，本次仅保留关键指标与核心字段
- 暂未单独生成暗色模式版 Stitch 物料；当前材料以 light 模式的 merchant 主题为主要原型方向

## 冲突记录

- 本次生成未发现事实源与当前 merchant token 的直接冲突
- 若后续事实源与 token 命名或主题值出现偏差，应优先修正事实源或 token，并重新导出本目录物料

## 复用建议

- 如果 Stitch 输出不满意，优先回到 `docs/0-product-design/lp-design-facts/merchant-portal.md` 修正事实
- 如果事实没问题但 Stitch 长期误解，再调整 `docs/0-product-design/prototype-adapters/stitch.md`
- 不要直接把本目录文件反向当成新的设计事实源长期维护
