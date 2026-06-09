# Card

`Card` 是 `@lpgj/lp-design` 的基础信息容器，用于承载经营指标、订单摘要、配置分组和需要轻量分区的详情块。

## 设计约束

- 卡片优先用于信息分组与摘要，不替代表格、抽屉和完整页面布局。
- 标题、描述、主体、底部操作拆成独立 slot，避免页面自己反复拼接同一结构。
- 默认视觉保持轻量，重点依靠内容层级而不是过重阴影制造存在感。
- 卡片内部间距保持一致，复杂业务排版通过 `className` 局部扩展。

## API

```tsx
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@lpgj/lp-design'
```

- `Card`: 根容器，继承原生 `div` 属性
- `CardHeader`: 头部区域
- `CardTitle`: 标题文本
- `CardDescription`: 辅助说明文本
- `CardContent`: 主要内容区域
- `CardFooter`: 底部操作或补充信息区域

## 示例

```tsx
<Card>
  <CardHeader>
    <CardTitle>今日新增订单</CardTitle>
    <CardDescription>截止 18:00</CardDescription>
  </CardHeader>
  <CardContent>128</CardContent>
</Card>
```

## 当前实现说明

- 当前实现是轻量 slot 容器，不内置业务态、骨架态或可折叠逻辑。
- 颜色和边框走语义 token，适合在不同主题下复用同一信息分组语言。
