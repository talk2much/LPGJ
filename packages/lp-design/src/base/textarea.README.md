# Textarea

`Textarea` 是 `@lpgj/lp-design` 的基础多行录入控件，适用于备注、审批意见、返修说明和补充上下文输入。

## 设计约束

- 多行输入不继承单行固定高度，但保持与 `Input` 一致的字号、圆角和 focus 语言。
- 长说明、规则和错误原因放在字段附近，不塞进 placeholder。
- 默认最小高度足以承载 3 到 4 行文本，避免一进入页面就显得拥挤。
- `disabled`、`readOnly`、`error` 必须有明确语义区分；其中 `disabled` 与 `readOnly` 当前复用同一套禁用视觉语言。
- 文案较长时优先允许纵向扩展，而不是强行压缩字号。

## API

```tsx
import { Textarea } from '@lpgj/lp-design'
```

- 继承原生 `textarea` 属性
- `aria-invalid`: 标记错误态
- `readOnly`: 只读展示，适合工单说明或系统生成内容

## 示例

```tsx
<Textarea placeholder="请补充返修要求，例如肤色、瑕疵处理和交付时间" />

<Textarea aria-invalid defaultValue="请尽快处理" />
```

## 当前实现说明

- `Textarea` 与 `Input` 共享同一层表单控件基线，减少表单页里不同录入控件的视觉割裂。
- 当前实现刻意保持轻量，不内置字数统计、自动伸缩或富文本能力，避免把页面模式硬塞进基础组件。
