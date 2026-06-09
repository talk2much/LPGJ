import type { Meta, StoryObj } from '@storybook/react'

import { Button } from './button'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from './drawer'

const meta = {
  title: 'Components/Drawer',
  component: DrawerContent,
  parameters: {
    docs: {
      description: {
        component: '基础侧边抽屉，适合详情预览、历史记录和不希望打断上下文的辅助流程。',
      },
    },
  },
} satisfies Meta<typeof DrawerContent>

export default meta

type Story = StoryObj<typeof meta>

export const RightSideDetail: Story = {
  render: () => (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">打开订单详情</Button>
      </DrawerTrigger>
      <DrawerContent side="right">
        <DrawerHeader>
          <DrawerTitle>订单详情</DrawerTitle>
          <DrawerDescription>
            适合在列表上下文中查看客户信息、交付节点和生产历史。
          </DrawerDescription>
        </DrawerHeader>
        <div className="space-y-3 text-sm">
          <div>订单号：LP20260602001</div>
          <div>客户：林女士</div>
          <div>拍摄日期：2026/06/08</div>
          <div>当前状态：待精修</div>
        </div>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="outline">关闭</Button>
          </DrawerClose>
          <DrawerClose asChild>
            <Button>进入完整详情</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
}

export const BottomSheet: Story = {
  render: () => (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">打开底部筛选</Button>
      </DrawerTrigger>
      <DrawerContent side="bottom" className="max-h-[75vh]">
        <DrawerHeader>
          <DrawerTitle>筛选订单</DrawerTitle>
          <DrawerDescription>移动端或窄屏场景优先使用底部弹出面板承载筛选条件。</DrawerDescription>
        </DrawerHeader>
        <div className="grid gap-3 text-sm">
          <div className="rounded-md border p-3">订单状态</div>
          <div className="rounded-md border p-3">拍摄日期</div>
          <div className="rounded-md border p-3">销售负责人</div>
        </div>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="outline">取消</Button>
          </DrawerClose>
          <DrawerClose asChild>
            <Button>应用筛选</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
}

export const TriggerExample: Story = {
  render: () => (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">打开抽屉</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>生产历史</DrawerTitle>
          <DrawerDescription>适合承载时间线、日志和上下文说明。</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="outline">关闭</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
}
