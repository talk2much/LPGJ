# Dialog

`Dialog` 是 `@lpgj/lp-design` 的基础模态弹窗组件，适用于确认操作、审核说明、风险提醒和需要暂时打断当前流程的交互。

## 设计约束

- 模态弹窗只承载短流程确认或必要说明，不承担复杂长表单和深层导航。
- 标题、说明、底部操作拆分为结构化 slot，保证弹窗内容层级稳定。
- 默认带遮罩、关闭按钮和动画，减少页面自行拼接时的交互遗漏。
- 文案默认使用中文，操作按钮保持 1 到 2 个主次动作即可。

## API

```tsx
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@lpgj/lp-design'
```

- `Dialog`: 根节点
- `DialogTrigger`: 触发器
- `DialogContent`: 内容容器
- `DialogHeader` / `DialogFooter`: 结构分区
- `DialogTitle` / `DialogDescription`: 标题与说明
- `DialogClose`: 关闭按钮或自定义关闭触发器

## 示例

```tsx
<Dialog>
  <DialogTrigger asChild>
    <Button>打开弹窗</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>确认提交审核？</DialogTitle>
      <DialogDescription>提交后不可撤回。</DialogDescription>
    </DialogHeader>
  </DialogContent>
</Dialog>
```

## 当前实现说明

- 当前实现基于 `@radix-ui/react-dialog`，内置遮罩、关闭按钮和开关动画。
- 默认样式适合中小尺寸确认弹窗；更复杂的上下文详情优先使用 `Drawer`。
