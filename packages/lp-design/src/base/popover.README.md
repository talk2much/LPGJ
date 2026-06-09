# Popover

`Popover` 是 `@lpgj/lp-design` 的基础浮层面板，适用于行内补充信息、轻量筛选、快捷操作和需要锚定触发器的小块内容。

## 设计约束

- Popover 只承载轻量内容，不替代 `Dialog` 或 `Drawer` 处理复杂流程。
- 面板必须围绕触发器展开，避免用户失去当前操作上下文。
- 浮层内容应尽量简短清晰，复杂表单优先升级为抽屉或弹窗。
- 视觉与 `DatePicker` 等已有浮层保持同一套边框、圆角和阴影语言。

## API

```tsx
import {
  Popover,
  PopoverAnchor,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from '@lpgj/lp-design'
```

- `Popover`: 根节点
- `PopoverTrigger`: 触发器
- `PopoverAnchor`: 自定义锚点
- `PopoverClose`: 关闭动作，适合包裹操作按钮或右上角关闭图标
- `PopoverContent`: 浮层内容，支持 `align`、`side`、`sideOffset` 等 Radix 原生属性

## 示例

```tsx
<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">打开浮层</Button>
  </PopoverTrigger>
  <PopoverContent align="start">
    快捷筛选
    <PopoverClose asChild>
      <Button size="sm" variant="ghost">
        关闭
      </Button>
    </PopoverClose>
  </PopoverContent>
</Popover>
```

## 当前实现说明

- 当前实现基于 `@radix-ui/react-popover`，并抽出为独立基础组件供 `DatePicker` 等组件复用。
- 默认样式适合轻量浮层内容；业务定制通过 `className` 在内容层扩展。
