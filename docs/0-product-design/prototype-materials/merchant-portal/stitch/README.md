# 商家工作台 Stitch 物料包

本目录存放基于 UI 事实源、设计 token 和 Stitch 适配说明生成的 Google Stitch 输入材料。

## 适用范围

- 产品端：商家工作台 `merchant-portal`
- 工具：Google Stitch
- 语言：简体中文

## 事实来源

必须以以下文件为准：

1. `docs/0-product-design/lp-design-facts/global-ui.md`
2. `docs/0-product-design/lp-design-facts/merchant-portal.md`
3. `docs/0-product-design/prototype-adapters/stitch.md`
4. `docs/3-technical-architecture/design-token-spec.md`
5. `packages/tokens/src/tokens.json`
6. `packages/lp-design/src/styles/generated/merchant-tokens.css`

## 上传顺序

建议按以下顺序上传给 Google Stitch：

1. `design-language.md`
2. `00-context.md`
3. `01-information-architecture.md`
4. `02-screens.md`
5. `03-flows.md`
6. `04-data-and-states.md`
7. `05-interaction-rules.md`
8. `06-copywriting.md`
9. `prompt.md`

如果上传数量受限，优先上传：

- `design-language.md`
- `00-context.md`
- `01-information-architecture.md`
- `02-screens.md`
- `04-data-and-states.md`
- `prompt.md`

## 目录文件说明

- `design-language.md`：全局视觉语言、merchant 主题 token、中文系统约束
- `00-context.md`：产品定位、目标用户、边界和原型目标
- `01-information-architecture.md`：导航结构、页面层级树和关键层级约束
- `02-screens.md`：页面清单、页面目标和关键区域
- `03-flows.md`：关键任务流和跨页面跳转
- `04-data-and-states.md`：指标、字段、状态、空态、加载态和错误态
- `05-interaction-rules.md`：筛选、上传、抽屉、批量操作、分析联动等交互规则
- `06-copywriting.md`：导航、按钮、状态和反馈文案
- `prompt.md`：最终给 Google Stitch 的生成指令
- `manifest.md`：本次材料生成的来源、范围、缺口和检查结果
