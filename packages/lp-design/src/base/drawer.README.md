# Drawer

`Drawer` 是 `@lpgj/lp-design` 的基础抽屉组件，适用于详情预览、生产历史、照片对比和不希望打断当前页面上下文的辅助流程。

## 设计约束

- 抽屉优先用于保留列表或页面上下文的详情查看，不替代全页编辑流程。
- PC 后台默认采用左右侧边抽屉，移动或窄屏场景可使用底部 sheet。
- 结构上与 `Dialog` 保持同一套标题、说明和底部操作语言，降低学习成本。
- 内容较长时允许内部滚动，但关闭入口必须保持清晰可见。

## API

```tsx
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@lpgj/lp-design'
```

- `Drawer`: 根节点
- `DrawerTrigger`: 触发器
- `DrawerContent`: 内容容器，支持 `side="left" | "right" | "top" | "bottom"`
- `DrawerHeader` / `DrawerFooter`: 结构分区
- `DrawerTitle` / `DrawerDescription`: 标题与说明
- `DrawerClose`: 自定义关闭触发器

## 示例

```tsx
<Drawer>
  <DrawerTrigger asChild>
    <Button variant="outline">查看订单详情</Button>
  </DrawerTrigger>
  <DrawerContent side="right">
    <DrawerHeader>
      <DrawerTitle>订单详情</DrawerTitle>
      <DrawerDescription>保留列表上下文查看更多信息。</DrawerDescription>
    </DrawerHeader>
  </DrawerContent>
</Drawer>
```

## 当前实现说明

- 当前实现复用 `Dialog` 的可访问性交互层，在视觉上改造成 side sheet / bottom sheet。
- 默认提供遮罩、关闭按钮和方向动画，不额外引入新的第三方依赖。
