# Button

`Button` 是 `@lpgj/lp-design` 的基础动作控件，服务各个 Web 应用的通用操作区。

## 设计约束

- 默认尺寸采用共享 Web 基线：`32px` 高、`14px` 字号；圆角与尺寸联动，避免小尺寸按钮过圆。
- 一个操作区只保留一个主按钮，避免主次动作竞争。
- 危险动作使用 `destructive`，业务流里仍应配合二次确认。
- `loading` 态自动禁用交互，并尽量保持原始按钮宽度不跳动。
- icon-only 按钮必须补充 `aria-label` 或 tooltip。
- 颜色、边框和状态色统一从 `tokens.json -> generated CSS vars -> Button` 这一条链路读取，避免组件层自行拼色。

## API

```tsx
import { Button } from '@lpgj/lp-design'
```

- `variant`: `default | destructive | outline | secondary | ghost | link`
- `size`: `default | sm | lg | icon`
- `loading`: 显示加载态并禁用交互
- `loadingText`: 为加载态提供覆盖文案
- `leadingIcon`: 前置图标
- `trailingIcon`: 后置图标
- `asChild`: 复用外层语义标签

## 示例

```tsx
<Button>保存更改</Button>

<Button leadingIcon={<Download className="size-4" />} variant="outline">
  导出明细
</Button>

<Button loading loadingText="提交中">
  提交审核
</Button>

<Button aria-label="打开筛选" size="icon" variant="ghost">
  <Filter className="size-4" />
</Button>
```

## 当前实现说明

- 当前实现将尺寸与颜色都收敛到 `component.button.*` alias；`Button` 只消费生成后的 CSS 变量，不直接写十六进制色值。
- 共享 Web 基线 token 负责 `height / radius / font-size / icon-size` 这类跨控件通用规格。
- 当前 `Button` 的圆角按尺寸分档：`sm` 更紧凑，`default` 保持标准，`lg` 略放开，`icon` 跟随默认按钮。
- `component.button.*` 负责 `padding / gap / spinner-size`，以及 `default / secondary / outline / ghost / destructive / link` 的颜色状态 alias。
- `secondary` 不再直接复用全局语义 `secondary`，避免在 dark 模式下误表现成品牌强调按钮。
