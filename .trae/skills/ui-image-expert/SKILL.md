---
name: 'ui-image-expert'
description: 'Generates UI image-generation materials from UI facts, product docs, and design tokens. Invoke when user asks to prepare prompts or knowledge packs for GPT-image or similar models.'
---

# UI Image Expert

`ui-image-expert` 用于基于项目内的 UI 事实源、产品资料、设计 token 和图像生成适配规则，生成一套可直接提供给生图 AI 的 UI 设计知识包。

## 何时使用

在以下场景调用本 Skill：

- 用户要求“为某个端生成 UI 生图材料”
- 用户要求“根据 UI 事实源导出给 GPT-image 的知识包”
- 用户要求“整理产品和设计资料，让生图 AI 能画出该端的 UI 设计稿”
- 用户对现有生图结果不满意，希望从事实源重新整理喂给图像模型的材料

不要在以下场景使用：

- 用户只是修改事实源本身，但没有要求导出给生图 AI 的材料
- 用户要求生成 Stitch 材料，此时优先使用 `stitch-expert`
- 用户要的是前端实现、Figma 组件或代码，不是给生图模型的知识包

## 目标

把以下事实来源转成一套结构化的 UI 生图输入材料：

- 全局 UI 事实源
- 指定端的 UI 事实源
- 产品定位与业务上下文
- 设计 token 规范
- token 唯一源和已生成样式 token

输出结果必须：

- 忠实反映事实源，不新增业务边界、导航层级或页面关系
- 明确为中文系统服务
- 能直接提供给 GPT-image、Imagen、Midjourney 风格的生图模型使用
- 写入统一目录，便于后续覆盖重生成

## 输入来源

执行时，按以下顺序读取：

1. `docs/00-ai-context/README.md`
2. `docs/0-product-design/product-overview.md`
3. `docs/0-product-design/ui-facts/global-ui.md`
4. 目标端事实源，例如：
   - `docs/0-product-design/ui-facts/merchant-portal.md`
5. `docs/3-technical-architecture/design-token-spec.md`
6. `packages/tokens/src/tokens.json`
7. 与目标端相关的已生成 token 样式文件，例如：
   - `packages/ui/src/styles/generated/merchant-tokens.css`
8. 端级事实源中列出的 feature packet、流程文档、领域文档，可作为补充核对材料

如补充材料与 `ui-facts` 冲突，以 `ui-facts` 为准。

## 输出目录约定

默认输出到：

`docs/0-product-design/image-generation-materials/<surface>/`

推荐再按模型类型拆分子目录，例如：

- `docs/0-product-design/image-generation-materials/merchant-portal/gpt-image/`
- `docs/0-product-design/image-generation-materials/merchant-portal/generic/`

如果用户没有指定模型，默认生成：

- `generic/`
- `gpt-image/`

## 输出文件清单

至少生成以下文件：

1. `README.md`
   - 说明本次材料的事实来源、适用模型、推荐使用方式
2. `design-brief.md`
   - 产品定位、用户、场景、页面目标、业务边界
3. `visual-language.md`
   - 色彩、字体、密度、布局、组件气质、token 摘要、中文系统约束
4. `interaction-brief.md`
   - 关键交互、页面关系、状态规则、禁止误解点
5. `screen-shot-list.md`
   - 建议生成哪些页面或画面，每个画面的重点是什么
6. `negative-prompts.md`
   - 禁止出现的视觉风格、错误页面关系、错误语言和错误内容
7. `prompt.md`
   - 给通用 UI 生图模型的主 Prompt
8. `gpt-image-prompt.md`
   - 针对 GPT-image 优化后的 Prompt
9. `manifest.md`
   - 记录输入来源文件、生成时间、覆盖范围、已知缺口

## 生成规则

### 1. 事实优先

- 页面关系、导航层级、业务边界必须以 `ui-facts/<surface>.md` 为准。
- 跨端语言、本地化、视觉和通用交互规则必须以 `ui-facts/global-ui.md` 为准。
- 图像 Prompt 不得自行新增事实源中不存在的页面、角色关系或业务步骤。

### 2. 生图模型适配

- 输出内容要适合图像模型理解，因此应多用清晰的场景描述、视觉特征、页面目标和局部细节要求。
- 同时要保留 UI 设计的结构信息，避免只剩抽象风格词。
- Prompt 应帮助模型生成“看起来正确的 UI 设计稿”，而不是模糊的概念海报。

### 3. Token 约束

- 颜色、字体、圆角、间距、密度和状态表达优先使用 token 语义描述。
- 如需要给图像模型更直观的表达，可写出核心 token 的具体色值和用途。
- 不得编造与当前 token 实现冲突的新品牌色、新状态色或新字体事实。

### 4. 中文系统约束

- 所有最终界面文案默认为简体中文。
- 不得输出英文导航、英文按钮、英文状态或英文占位名。
- 仅允许保留必要缩写，如 `ROI`、`KPI`、`AI`、`ID`。
- 金额、日期、姓名、城市、手机号必须符合中国大陆语境。

### 5. 缺口处理

- 如果事实源缺少某个页面所需的核心信息，不要自行脑补。
- 应在 `manifest.md` 中记录缺口，并在相关输出中使用“待事实源补充”而不是虚构内容。
- 如果缺口会导致图像模型大概率误解页面结构，必须明确指出风险。

## 推荐生成顺序

1. 先整理 `design-brief.md`
2. 再整理 `visual-language.md` 和 `interaction-brief.md`
3. 然后整理 `screen-shot-list.md` 和 `negative-prompts.md`
4. 最后生成 `prompt.md` 与 `gpt-image-prompt.md`
5. 收尾写入 `README.md` 和 `manifest.md`

## 质量检查

生成后必须检查：

- 输出路径是否正确
- 文件是否齐全
- 是否存在与事实源冲突的导航层级或页面关系
- 是否出现英文界面文案
- 是否误把后台页面做成海报、官网或移动端界面
- 是否在 `manifest.md` 中记录了冲突与缺口

## 示例触发

用户说：

- “你好，ui-image-expert，请为我生成商家工作台的 UI 生图材料”
- “请基于 UI 事实源导出 merchant-portal 给 gpt-image 的知识包”

此时应：

1. 读取 `global-ui.md`、端级事实源、产品文档和 token 相关文件
2. 在 `docs/0-product-design/image-generation-materials/<surface>/` 下生成材料
3. 回报生成的文件列表、适用模型、事实冲突和缺口情况
