# Checkbox

`Checkbox` 是 `@lpgj/lp-design` 的多选勾选控件，适用于可独立叠加的布尔选项，例如加选精修、附加服务和协议确认。

## 设计约束

- Checkbox 只表达“可多选”，互斥选项应改用 `RadioGroup`。
- 可点击区域应与标签组合使用，避免只让用户点很小的勾选框。
- 选中态用明确的填充和勾标识，不只靠颜色变化。
- 错误态应与字段说明配合，避免只在框体变红。
- 禁用态仍需保留标签可读性，帮助用户理解不可操作原因。

## API

```tsx
import { Checkbox } from '@lpgj/lp-design'
```

- 继承 `@radix-ui/react-checkbox` 的核心属性
- `checked`: 受控选中态
- `onCheckedChange`: 选中态变化回调
- `aria-invalid`: 标记错误态

## 示例

```tsx
<Checkbox id="master-retouch" />

<Checkbox checked aria-invalid />
```

## 当前实现说明

- 当前实现基于 Radix Checkbox，保留可访问性和键盘交互能力。
- 勾选框尺寸保持紧凑，建议与 `Label` 或自定义点击容器组合使用。
