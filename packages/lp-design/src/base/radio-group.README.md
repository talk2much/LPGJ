# RadioGroup

`RadioGroup` 是 `@lpgj/lp-design` 的单选组控件，适用于互斥决策，例如售后处理方案、审批结论和业务流分支。

## 设计约束

- 同一组里只能保留一个选项为真，非互斥场景不要误用单选。
- 选项标签需要直接说明结果差异，避免用户只看到抽象短词。
- 单选点应与文字成组布局，确保键盘和点击操作都自然。
- 当选项会触发额外输入区时，展开关系要清晰可预期。
- 禁用项保留可读性，不让用户误会内容缺失。

## API

```tsx
import { RadioGroup, RadioGroupItem } from '@lpgj/lp-design'
```

- `RadioGroup`: 继承 `@radix-ui/react-radio-group` 的核心属性
- `RadioGroupItem`: 单个选项原语
- `value` / `defaultValue`: 当前选择值
- `onValueChange`: 选项切换回调

## 示例

```tsx
<RadioGroup defaultValue="approve">
  <RadioGroupItem value="approve" />
  <RadioGroupItem value="reject" />
</RadioGroup>
```

## 当前实现说明

- 当前实现只负责单选原语与状态表现，不内置卡片化选项样式。
- 页面若需要“带说明的卡片单选”，应基于当前原语向上组合，而不是在底层直接耦合业务布局。
