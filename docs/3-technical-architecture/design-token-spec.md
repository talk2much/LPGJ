# Design Token Spec

本文件是旅拍管家的 design token 规范说明，用于约束唯一源的结构、命名和生成链路。它不替代 [DESIGN.md](file:///Users/surainchang/Projects/lpgj/DESIGN.md)；`DESIGN.md` 负责高层设计语言、端变体和使用规则，本文件负责 token 的结构与实现约束。

当前事实源已经收敛到：

- `packages/tokens/src/tokens.json`：唯一可编辑 token 源
- `packages/tokens/src/generated/index.ts`：供 TS/React 消费的生成产物
- `packages/lp-design/src/styles/generated/*.css`：供 `@lpgj/lp-design` 样式入口消费的生成产物

文档不再手写 token 事实值；文档负责解释规则，值以唯一源为准。

## 1. 使用原则

- 先定义语义，再定义具体值。不要从组件里反推零散颜色名。
- 优先使用 semantic token，不直接在页面和组件中写裸色值。
- 端差异优先通过 theme alias 承载，不复制一套新的基础 token。
- 所有核心 token 默认要求 light / dark 双模式成对存在。
- 新增业务状态时，优先补充 domain token，而不是在业务组件内追加裸色。

## 2. Token 分层

推荐按 6 层组织：

1. `foundation`：原始设计材料，如颜色、字号、间距、圆角、阴影、动效。
2. `semantic`：设计系统通用语义，如 surface、text、border、brand、state。
3. `shared web baseline`：跨 Web 基础控件共用的控制语言，如高度、圆角、字号、icon 尺寸。
4. `domain`：旅拍业务稳定语义，如照片资产层级、工单状态、价格与风险。
5. `component`：高频组件别名，如 button、input、table、badge、dialog。
6. `theme`：端级别 alias，如 merchant、customer、expert、platform、growth。

## 3. AI Usage Contract

AI 在设计与实现时必须遵守以下规则：

- 禁止直接把 `foundation.color.*` 当成业务页面 token 使用，除非在 token 定义文件内部。
- 禁止在产品页面和共享组件中直接写十六进制颜色，实验区除外。
- 禁止跳过 `semantic` 直接新增业务组件私有色。
- 共享 Web 控件语言应先沉淀到 shared web baseline，再由 `component.*` 做 alias 或局部特化。
- 如果找不到合适 token，先提出缺口并补 token 设计，再继续实现。
- 涉及 dark mode 时，必须同时检查 surface、text、border、state、focus 的成对可读性。

## 4. Foundation Tokens

这一层是原材料，设计师最适合先填写。建议使用 OKLCH 或可稳定映射到 OKLCH 的色板体系。

### 4.1 Color Primitives

按色相族与明度阶组织，避免直接使用组件语义命名。

```yaml
foundation:
  color:
    neutral:
      0: ''
      50: ''
      100: ''
      200: ''
      300: ''
      400: ''
      500: ''
      600: ''
      700: ''
      800: ''
      900: ''
      950: ''
    blue:
      50: ''
      100: ''
      200: ''
      300: ''
      400: ''
      500: ''
      600: ''
      700: ''
      800: ''
      900: ''
    gold:
      50: ''
      100: ''
      200: ''
      300: ''
      400: ''
      500: ''
      600: ''
      700: ''
      800: ''
      900: ''
    green:
      50: ''
      100: ''
      200: ''
      300: ''
      400: ''
      500: ''
      600: ''
      700: ''
      800: ''
      900: ''
    orange:
      50: ''
      100: ''
      200: ''
      300: ''
      400: ''
      500: ''
      600: ''
      700: ''
      800: ''
      900: ''
    red:
      50: ''
      100: ''
      200: ''
      300: ''
      400: ''
      500: ''
      600: ''
      700: ''
      800: ''
      900: ''
```

填写建议：

- `neutral` 用于 surface、text、border 的主骨架。
- `blue` 用于处理流、选中态、链接和信息强调。
- `gold` 用于价值、专家背书、大师精修与高价值权益。
- `green`、`orange`、`red` 只承载稳定状态，不拿来做装饰品牌色。

### 4.2 Alpha / Overlay

```yaml
foundation:
  alpha:
    black:
      4: ''
      8: ''
      12: ''
      24: ''
      40: ''
      64: ''
    white:
      4: ''
      8: ''
      12: ''
      24: ''
      40: ''
      64: ''
```

### 4.3 Typography

```yaml
foundation:
  typography:
    fontFamily:
      sansCn: ''
      sansLatin: ''
      mono: ''
      display: ''
    fontSize:
      12: ''
      14: ''
      16: ''
      18: ''
      20: ''
      24: ''
      28: ''
      32: ''
    lineHeight:
      tight: ''
      normal: ''
      relaxed: ''
    fontWeight:
      regular: ''
      medium: ''
      semibold: ''
      bold: ''
    letterSpacing:
      tight: ''
      normal: ''
      wide: ''
```

### 4.4 Space / Radius / Shadow / Motion

```yaml
foundation:
  space:
    0: ''
    2: ''
    4: ''
    6: ''
    8: ''
    12: ''
    16: ''
    20: ''
    24: ''
    32: ''
    40: ''
    48: ''
    64: ''
  radius:
    none: ''
    xs: ''
    sm: ''
    md: ''
    lg: ''
    xl: ''
    2xl: ''
    full: ''
  shadow:
    xs: ''
    sm: ''
    md: ''
    lg: ''
    xl: ''
  motion:
    duration:
      fast: ''
      normal: ''
      slow: ''
    easing:
      standard: ''
      emphasized: ''
      exit: ''
```

## 5. Semantic Tokens

这是共享组件和页面最优先使用的层。

### 5.1 Surface / Text / Border / Brand / Focus / State

```yaml
semantic:
  light:
    surface:
      canvas: ''
      page: ''
      panel: ''
      card: ''
      elevated: ''
      overlay: ''
      inverse: ''
    text:
      primary: ''
      secondary: ''
      tertiary: ''
      disabled: ''
      inverse: ''
      link: ''
    border:
      default: ''
      subtle: ''
      strong: ''
      focus: ''
    brand:
      primary: ''
      primaryHover: ''
      primaryActive: ''
      secondary: ''
      emphasis: ''
    focus:
      ring: ''
      outline: ''
    state:
      info: ''
      success: ''
      warning: ''
      error: ''
      processing: ''
      neutral: ''
  dark:
    surface:
      canvas: ''
      page: ''
      panel: ''
      card: ''
      elevated: ''
      overlay: ''
      inverse: ''
    text:
      primary: ''
      secondary: ''
      tertiary: ''
      disabled: ''
      inverse: ''
      link: ''
    border:
      default: ''
      subtle: ''
      strong: ''
      focus: ''
    brand:
      primary: ''
      primaryHover: ''
      primaryActive: ''
      secondary: ''
      emphasis: ''
    focus:
      ring: ''
      outline: ''
    state:
      info: ''
      success: ''
      warning: ''
      error: ''
      processing: ''
      neutral: ''
```

约束建议：

- `surface` 至少保留 4 层，确保 light / dark 都能形成层级。
- `text` 至少保留 4 档，不要把辅助信息和禁用信息混成一档。
- `processing` 不等于 `info`，它是旅拍管家高频业务状态，应单独存在。

### 5.2 Shared Web Baseline Tokens

这一层用于承载多个 Web 基础控件共用的控制语言，例如 `Button / Input / TabsTrigger / SelectTrigger`。

```yaml
sharedWeb:
  control:
    height:
      default: ''
      sm: ''
      lg: ''
    radius:
      sm: ''
      default: ''
      lg: ''
    fontSize:
      default: ''
    iconSize:
      default: ''
```

适用场景：

- 多个基础控件都使用同一高度，如 `32 / 28 / 36`
- 多个基础控件共享同一套与尺寸联动的圆角档位，如 `8 / 10 / 10`
- 多个基础控件默认使用同一字号，如 `14px`
- icon-only 控件共享同一 icon 尺寸

落地约束：

- shared web baseline 只定义跨控件稳定共享的规格，不承载组件私有状态色。
- 当某个组件需要长期偏离共享基线时，优先在 `component.*` 层做 alias 或覆盖，不直接回写裸值到组件。
- shared web baseline 与 `component.*` 可以共存，但都必须落在同一个 `tokens.json` 唯一源文件中。

## 6. Domain Tokens

该层用于承载旅拍业务的稳定语义，避免每次在页面里重新发明颜色含义。

```yaml
domain:
  photo:
    raw: ''
    baseRetouch: ''
    standardRetouch: ''
    masterRetouch: ''
    compareBefore: ''
    compareAfter: ''
  workflow:
    draft: ''
    pending: ''
    processing: ''
    review: ''
    completed: ''
    warning: ''
    risk: ''
    blocked: ''
  commerce:
    price: ''
    premium: ''
    discount: ''
    paid: ''
    refund: ''
  risk:
    low: ''
    medium: ''
    high: ''
    critical: ''
  metric:
    positive: ''
    negative: ''
    neutral: ''
  chart:
    series1: ''
    series2: ''
    series3: ''
    series4: ''
    series5: ''
    series6: ''
```

填写建议：

- `photo.*` 用于底片、标准精修、大师精修等资产层级。
- `workflow.*` 用于工单、订单、审核、调度等通用流程态。
- `commerce.*` 用于价格、权益、支付完成、退款等交易场景。
- `chart.*` 要单独检查 dark mode 下的线条与填充可读性。

## 7. Component Tokens

组件层建议只为高频组件建立 alias，避免为每个小组件都造一层 token。

```yaml
component:
  button:
    height:
      default: '{sharedWeb.control.height.default}'
      sm: '{sharedWeb.control.height.sm}'
      lg: '{sharedWeb.control.height.lg}'
    radius:
      sm: '{sharedWeb.control.radius.sm}'
      default: '{sharedWeb.control.radius.default}'
      lg: '{sharedWeb.control.radius.lg}'
      icon: '{sharedWeb.control.radius.default}'
    fontSize:
      default: '{sharedWeb.control.fontSize.default}'
      sm: ''
    paddingX:
      default: ''
      sm: ''
      lg: ''
    gap: ''
    iconSize: '{sharedWeb.control.iconSize.default}'
    spinnerSize: ''
    primary:
      bg: ''
      text: ''
      border: ''
      hover: ''
      active: ''
      disabled: ''
    secondary:
      bg: ''
      text: ''
      border: ''
      hover: ''
      active: ''
      disabled: ''
    ghost:
      bg: ''
      text: ''
      border: ''
      hover: ''
      active: ''
      disabled: ''
    danger:
      bg: ''
      text: ''
      border: ''
      hover: ''
      active: ''
      disabled: ''
  input:
    bg: ''
    text: ''
    border: ''
    placeholder: ''
    focus: ''
    error: ''
    disabled: ''
  table:
    headerBg: ''
    rowBg: ''
    rowHover: ''
    rowSelected: ''
    border: ''
  badge:
    infoBg: ''
    infoText: ''
    successBg: ''
    successText: ''
    warningBg: ''
    warningText: ''
    riskBg: ''
    riskText: ''
  dialog:
    bg: ''
    text: ''
    border: ''
    overlay: ''
```

约束建议：

- `component.*` 优先作为 alias 层，复用 shared web baseline 与 semantic token，而不是复制第二份事实值。
- 只有组件独有或未来需要单独演进的规格，才应该放在 `component.*`，例如 `button.gap`、`button.spinnerSize`。
- 组件颜色别名如果没有长期独立维护需求，可继续直接消费 semantic token。

## 8. Theme Alias Tokens

端级主题只做 alias，不重新定义一整套基础 token。

```yaml
theme:
  merchant:
    surfaceCanvas: ''
    surfacePanel: ''
    brandPrimary: ''
    brandEmphasis: ''
    domainProcessing: ''
    domainPremium: ''
  customer:
    surfaceCanvas: ''
    surfacePanel: ''
    brandPrimary: ''
    brandEmphasis: ''
    commercePrice: ''
    photoCompareAfter: ''
  expert:
    surfaceCanvas: ''
    surfacePanel: ''
    brandPrimary: ''
    brandEmphasis: ''
    workflowProcessing: ''
    photoCompareBefore: ''
  platform:
    surfaceCanvas: ''
    surfacePanel: ''
    brandPrimary: ''
    brandEmphasis: ''
    riskHigh: ''
    workflowPending: ''
  growth:
    surfaceCanvas: ''
    surfacePanel: ''
    brandPrimary: ''
    brandEmphasis: ''
    metricPositive: ''
    chartSeries1: ''
```

## 9. Dark Mode Checklist

设计师和 AI 在填写或实现 token 时，需要逐项检查：

- 是否所有核心 semantic token 都有 `light` / `dark` 两套值。
- dark 下是否至少有 `canvas / page / panel / elevated` 4 层 surface。
- dark 下 `text.primary` 与主背景是否满足 4.5:1 对比。
- dark 下 `text.secondary`、`text.tertiary` 是否仍然可读，而不是发灰糊掉。
- `border.default` 在 dark 下是否仍能支撑表格、输入框和面板结构。
- `state.*` 在 dark 下是否单独校正过，而不是直接套 light 值。
- `focus.ring` 在 dark 下是否足够亮，且不依赖单一颜色。
- 图表系列色在 dark 下是否能被区分，并且有文字或线型辅助。

## 10. Implementation Mapping

实现时建议补充映射表，保持设计与代码同构。

| Token Path                    | Figma Variable | CSS Variable | TS Constant | Status  | Notes |
| ----------------------------- | -------------- | ------------ | ----------- | ------- | ----- |
| `semantic.light.surface.page` | `[待填写]`     | `[待填写]`   | `[待填写]`  | `draft` |       |
| `semantic.light.text.primary` | `[待填写]`     | `[待填写]`   | `[待填写]`  | `draft` |       |
| `domain.photo.masterRetouch`  | `[待填写]`     | `[待填写]`   | `[待填写]`  | `draft` |       |

建议状态：

- `draft`：结构已确认，值待设计师填写。
- `candidate`：已有候选值，待评审。
- `approved`：设计确认，可实现。
- `implemented`：已进入代码。
- `deprecated`：不再推荐使用。

## 11. 协作方式

推荐按以下顺序协作：

1. 设计师先填写 `foundation.color`、`semantic.surface/text/brand/state`。
2. AI 协助检查命名、dark mode 完整性与语义缺口。
3. 再补 shared web baseline，沉淀跨 Web 基础控件共用的控制语言。
4. 再补 `domain` 与 `theme alias`，收敛多端差异。
5. 最后补 `component` 与 implementation mapping，把规范映射到代码。

## 12. 待填写区

这一节可直接作为设计师工作区使用。

### 当前优先级 A

- [ ] `foundation.color.neutral`
- [ ] `foundation.color.blue`
- [ ] `foundation.color.gold`
- [ ] `semantic.light.surface`
- [ ] `semantic.dark.surface`
- [ ] `semantic.light.text`
- [ ] `semantic.dark.text`
- [ ] `semantic.light.brand`
- [ ] `semantic.dark.brand`
- [ ] `semantic.light.state`
- [ ] `semantic.dark.state`

### 当前优先级 B

- [ ] `domain.photo`
- [ ] `domain.workflow`
- [ ] `domain.commerce`
- [ ] `theme.merchant`
- [ ] `theme.customer`
- [ ] `theme.expert`
- [ ] `theme.platform`
- [ ] `theme.growth`
