# Tooltip

`Tooltip` 是 `@lpgj/lp-design` 的基础提示浮层，适用于解释图标含义、补充短说明和展示禁用原因。当前交互和基础动画对齐到 shadcn/ui 的 `Tooltip` 模式。

## 设计约束

- Tooltip 只放短文本说明，不放多步骤操作和复杂交互。
- 说明应直接回答用户当前疑问，避免重复按钮或字段自身文案。
- 后台禁用原因、图标含义和图表点位信息优先使用 Tooltip 承载。
- 默认文案使用中文，尽量控制在一到两行内完成表达。

## API

```tsx
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@lpgj/lp-design'
```

- `TooltipProvider`: 提供全局延迟配置
- `Tooltip`: 根节点
- `TooltipTrigger`: 触发器
- `TooltipContent`: 提示内容，支持 `side`、`align`、`sideOffset` 等属性

推荐将 `TooltipProvider` 放在应用根部，而不是每个页面局部重复包裹。

## 示例

```tsx
<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <button type="button">?</button>
    </TooltipTrigger>
    <TooltipContent>请先补齐客户手机号</TooltipContent>
  </Tooltip>
</TooltipProvider>
```

## 当前实现说明

- 当前实现基于 `@radix-ui/react-tooltip`，默认 `sideOffset=4`，并补齐了方向感知的进入/退出动画。
- 当需要承载可点击内容或更复杂布局时，应升级为 `Popover` 或 `Drawer`。
