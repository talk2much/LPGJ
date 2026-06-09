# Input

`Input` 是 `@lpgj/lp-design` 的基础单行录入控件，适用于搜索、筛选、表单字段和轻量编号输入。

## 设计约束

- 默认与 `Button`、`SelectTrigger` 对齐，统一使用共享 Web 基线的 `32px` 高、`14px` 字号和 `10px` 圆角。
- placeholder 只用于举例，不替代字段标签、说明或校验原因。
- `focus` 优先通过边框与 `ring` 强调，不使用高饱和发光。
- `disabled` 与 `readOnly` 保留不同交互语义，但当前采用同一套禁用视觉语言，降低认知噪音。
- 搜索框、筛选框是 `Input` 的场景化变体，不再发明新的尺寸体系。

## API

```tsx
import { Input } from '@lpgj/lp-design'
```

- 继承原生 `input` 属性
- `type`: 控制输入语义，如 `text | search | email | number`
- `aria-invalid`: 标记错误态
- `readOnly`: 只读但仍可选中文本，适合系统生成值或可复制字段

## 示例

```tsx
<Input placeholder="请输入客户姓名" />

<Input aria-invalid defaultValue="2026-ABCD" />

<Input readOnly value="LP20260602001" />
```

## 当前实现说明

- 当前实现复用统一的表单控件基线类，确保与 `Textarea`、`Select`、`DatePicker` 保持同一套输入语言。
- 样式只消费共享语义 token，如 `input`、`ring`、`background`、`destructive`，不绑定单一业务端。
