# Switch

`Switch` 是 `@lpgj/lp-design` 的开关控件，适用于立即生效的布尔切换，例如展示原片、自动同步和通知提醒。

## 设计约束

- Switch 适合“打开/关闭”即时状态，不用于提交后才生效的表单确认。
- 标签文案应表达状态结果，而不是只写抽象名词。
- 开启与关闭态要有清晰的轨道与滑块位置差异。
- 禁用态和加载态不要混淆，避免用户误判系统无响应。
- 当切换有较大副作用时，应在近处补充说明，而不是只留一个开关。

## API

```tsx
import { Switch } from '@lpgj/lp-design'
```

- 继承 `@radix-ui/react-switch` 的核心属性
- `checked`: 受控开关态
- `onCheckedChange`: 状态变化回调
- `disabled`: 禁用交互

## 示例

```tsx
<Switch />

<Switch checked />
```

## 当前实现说明

- 当前实现基于 Radix Switch，优先保证键盘和屏幕阅读器语义正确。
- 轨道与滑块延续现有语义 token，不额外引入业务色值。
