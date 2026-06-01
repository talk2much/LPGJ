---
name: 'stitch-expert'
description: 'Generates Google Stitch prototype materials from UI facts and design tokens. Invoke when user asks to create Stitch inputs for a product surface.'
---

# Stitch Expert

`stitch-expert` 用于基于项目内的 UI 事实源、设计 token 和原型工具适配规则，生成一套可直接提供给 Google Stitch 的原型输入物料。

## 何时使用

在以下场景调用本 Skill：

- 用户要求“为某个端生成 Stitch 材料”
- 用户要求“根据 UI 事实源生成 Google Stitch 输入包”
- 用户要求“从事实源重新导出商家工作台/专家工作台/用户小程序的原型物料”
- 用户对当前 Stitch 输出不满意，希望从事实源重新整理输入物料

不要在以下场景使用：

- 用户只是讨论页面结构，还没有要求生成 Stitch 材料
- 用户要修改事实源本身，但没有要求导出原型输入包
- 用户要生成的不是 Stitch 材料，而是代码、Figma 组件或前端实现

## 目标

把以下事实来源转成一套结构化 Stitch 输入包：

- 全局 UI 事实源
- 指定端的 UI 事实源
- 设计 token 规范
- token 唯一源和已生成样式 token
- Stitch 适配说明

输出结果必须：

- 忠实反映事实源，不新增业务边界、导航层级或页面关系
- 明确为中文系统服务
- 能直接上传给 Google Stitch 使用
- 写入统一目录，便于后续覆盖重生成

## 输入来源

执行时，按以下顺序读取：

1. `docs/00-ai-context/README.md`
2. `docs/0-product-design/ui-facts/global-ui.md`
3. 目标端事实源，例如：
   - `docs/0-product-design/ui-facts/merchant-portal.md`
4. `docs/0-product-design/prototype-adapters/stitch.md`
5. `docs/3-technical-architecture/design-token-spec.md`
6. `packages/tokens/src/tokens.json`
7. 与目标端相关的已生成 token 样式文件，例如：
   - `packages/ui/src/styles/generated/merchant-tokens.css`

如存在 feature packet、产品文档或领域文档在端级事实源中被引用，可作为补充核对材料，但不能覆盖事实源。

## 输出目录约定

默认输出到：

`docs/0-product-design/prototype-materials/<surface>/stitch/`

例如商家工作台输出到：

`docs/0-product-design/prototype-materials/merchant-portal/stitch/`

同一路径已存在时，允许覆盖更新，以最新事实源为准。

## 输出文件清单

生成以下文件：

1. `README.md`
   - 说明本次材料的事实来源、生成范围、适用工具和上传顺序
2. `design-language.md`
   - 汇总全局视觉语言、端级视觉差异、token 相关约束、中文系统约束
3. `00-context.md`
   - 产品定位、目标用户、边界、角色和原型目标
4. `01-information-architecture.md`
   - 一级导航、页面层级树、关键层级约束
5. `02-screens.md`
   - 页面清单、页面目标、每页关键区域
6. `03-flows.md`
   - 关键任务流和跨页面跳转
7. `04-data-and-states.md`
   - 指标、字段、状态、空态、加载态、错误态
8. `05-interaction-rules.md`
   - 上传、筛选、抽屉、批量操作、策略编辑、分析联动等交互规则
9. `06-copywriting.md`
   - 导航、按钮、状态、空态、错误提示和禁用文案
10. `prompt.md`

- 给 Google Stitch 的最终 Prompt

11. `manifest.md`

- 记录输入来源文件、生成时间、覆盖范围、已知缺口

## 生成规则

### 1. 事实优先

- 端级页面关系、导航层级、页面父子关系、业务边界必须以 `ui-facts/<surface>.md` 为准。
- 跨端语言、本地化、视觉和通用交互规则必须以 `ui-facts/global-ui.md` 为准。
- Prompt 不得自行新增事实源中不存在的一级导航、页面流程或状态体系。

### 2. Token 约束

- 颜色、字体、圆角、间距、密度和状态表达应优先使用设计 token 的语义层描述。
- 若 token 文件中缺少可直接映射到原型工具的值，可在文案中用“使用当前 merchant 主题 token”表达，不得编造与代码实现冲突的新 token 事实。
- 如发现事实源与 token 或生成样式冲突，需要在 `manifest.md` 中明确记录冲突点。

### 3. 中文系统约束

- 所有可见界面文案默认使用简体中文。
- 不得输出英文导航、英文按钮、英文状态或英文占位名。
- 仅允许保留必要缩写，如 `ROI`、`KPI`、`AI`、`ID`。
- 金额、日期、姓名、城市、手机号必须符合中国大陆语境。

### 4. 缺口处理

- 如果事实源缺少某个页面所需的核心信息，不要自行脑补。
- 应在 `manifest.md` 中记录缺口，并在相关文件中尽量使用“待事实源补充”而不是虚构内容。
- 如果缺口导致无法可靠生成 `prompt.md`，应明确指出阻塞点。

## 推荐生成顺序

1. 先整理 `design-language.md` 与 `00-context.md`
2. 再整理 `01-information-architecture.md` 与 `02-screens.md`
3. 然后整理 `03-flows.md`、`04-data-and-states.md`、`05-interaction-rules.md`
4. 再整理 `06-copywriting.md`
5. 最后基于以上结构化材料生成 `prompt.md`
6. 收尾写入 `README.md` 和 `manifest.md`

## 质量检查

生成后必须检查：

- 输出路径是否正确
- 文件是否齐全
- 是否存在与事实源冲突的导航层级
- 是否出现英文界面文案
- 是否引用了已删除或过期的旧文档
- 是否在 `manifest.md` 中记录了冲突与缺口

## 示例触发

用户说：

- “你好，stitch-expert，请为我生成商家工作台的 Stitch 材料”
- “请基于 UI 事实源导出 merchant-portal 的 Stitch 输入包”

此时应：

1. 读取 `global-ui.md`、`merchant-portal.md`、token 相关文件和 `prototype-adapters/stitch.md`
2. 在 `docs/0-product-design/prototype-materials/merchant-portal/stitch/` 下生成完整材料
3. 回报生成的文件列表、事实冲突和缺口情况
