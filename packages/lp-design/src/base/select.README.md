# Select

`Select` 是 `@lpgj/lp-design` 的基础单选下拉控件，适用于状态筛选、分类选择和低频结构化选项录入。

## 设计约束

- 触发器与 `Input` 保持同一套尺寸、圆角和 focus 语言。
- 选项数量适中时优先使用下拉；若选项极多或需要模糊检索，应升级为搜索选择器。
- placeholder 只提示预期，不承担业务说明。
- 选中态要在面板中有明确反馈，避免用户重复点击。
- 长选项文案以截断或换层级处理，不把 trigger 撑坏。

## API

```tsx
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@lpgj/lp-design'
```

- 基于 `@radix-ui/react-select`
- `SelectTrigger`: 触发器
- `SelectContent`: 下拉面板
- `SelectItem`: 选项
- `SelectValue`: 当前展示值

## 示例

```tsx
<Select defaultValue="pending">
  <SelectTrigger>
    <SelectValue placeholder="请选择处理状态" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="pending">待处理</SelectItem>
    <SelectItem value="processing">处理中</SelectItem>
    <SelectItem value="done">已完成</SelectItem>
  </SelectContent>
</Select>
```

## 当前实现说明

- 当前实现对齐统一表单触发器基线，减少 `Input` 与 `Select` 混排时的视觉跳动。
- 目前仍保持基础单选形态，不内置搜索、多选、分组或虚拟滚动能力。
