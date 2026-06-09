# DatePicker

`DatePicker` 是 `@lpgj/lp-design` 的基础日期选择控件，用于单日或日期范围选择，适用于经营报表、筛选栏、预约时间和审批统计。

## 设计约束

- 触发器与 `Input`、`Select` 保持同一套输入语言，避免筛选区出现样式割裂。
- 单日与区间共用同一组件语言，不拆成两套完全不同的交互心智。
- 区间选择默认展示两个月，降低跨月场景的操作成本。
- 清空能力应明确可见，但不能干扰主触发操作。
- 日期组件只解决日期选择，不内置业务快捷区、预设方案或复杂时区策略。

## API

```tsx
import { DatePicker } from '@lpgj/lp-design'
```

- `mode`: `single | range`
- `value` / `defaultValue`: 当前日期或区间
- `onChange`: 选择结果变化回调
- `placeholder`: 未选择时的提示文案
- `disabledDates`: 禁用日期规则
- `clearable`: 是否允许清空
- `startMonth` / `endMonth`: 月份导航边界
- `readOnly`: 只读展示，保留已选值但不允许重新打开或清空

## 示例

```tsx
<DatePicker placeholder="选择拍摄日期" />

<DatePicker
  mode="range"
  placeholder="选择经营时间范围"
  onChange={(value) => console.log(value)}
/>
```

## 当前实现说明

- 当前实现基于 `Popover + react-day-picker`，在保持维护成本可控的前提下同时支持单日和区间。
- 区间模式采用“先选开始，再选结束，完成后自动关闭”的交互；已有完整区间时再次点击会从新的开始日期重选。
- 日历面板复用统一按钮与输入 token 语言，不再单独发明一套日期控件视觉规则。
