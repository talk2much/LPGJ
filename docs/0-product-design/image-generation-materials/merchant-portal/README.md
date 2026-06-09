# 商家工作台 UI 生图知识包

本目录存放基于产品文档、UI 事实源和设计 token 整理出的商家工作台 UI 生图材料，用于喂给 `gpt-image` 等生图模型生成 UI 设计稿。

## 事实来源

1. `docs/0-product-design/product-overview.md`
2. `docs/0-product-design/lp-design-facts/global-ui.md`
3. `docs/0-product-design/lp-design-facts/merchant-portal.md`
4. `docs/3-technical-architecture/design-token-spec.md`
5. `packages/tokens/src/tokens.json`
6. `packages/lp-design/src/styles/generated/merchant-tokens.css`

## 使用方式

1. 先阅读 `design-brief.md`、`visual-language.md`、`interaction-brief.md`
2. 再参考 `screen-shot-list.md` 决定第一轮要画哪些页面
3. 把 `negative-prompts.md` 一起喂给模型，减少误解
4. 通用模型优先使用 `prompt.md`
5. `gpt-image` 优先使用 `gpt-image-prompt.md`

## 文件说明

- `design-brief.md`：产品定位、角色、边界、页面目标
- `visual-language.md`：视觉语言、token 摘要、中文系统约束
- `interaction-brief.md`：关键交互、层级关系、状态规则
- `screen-shot-list.md`：建议生成的页面画面与重点
- `negative-prompts.md`：明确禁止的错误方向
- `prompt.md`：通用 UI 生图 Prompt
- `gpt-image-prompt.md`：针对 `gpt-image` 优化的 Prompt
- `manifest.md`：生成来源、范围与缺口
