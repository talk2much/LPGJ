import type { Meta, StoryObj } from '@storybook/react'
import { Info } from 'lucide-react'

import { Button } from './button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './tooltip'

const meta = {
  title: 'Components/Tooltip',
  component: TooltipContent,
  parameters: {
    docs: {
      description: {
        component:
          '基础提示浮层，交互和动画参考 shadcn/ui 的 Tooltip，用于 hover 或键盘 focus 时展示短说明。',
      },
    },
  },
  decorators: [
    (Story) => (
      <TooltipProvider>
        <div className="flex min-h-32 items-center justify-center p-8">
          <Story />
        </div>
      </TooltipProvider>
    ),
  ],
} satisfies Meta<typeof TooltipContent>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">悬停查看说明</Button>
      </TooltipTrigger>
      <TooltipContent>仅管理员可修改结算规则</TooltipContent>
    </Tooltip>
  ),
}

export const FourSides: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-4">
      <div />
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">上方</Button>
        </TooltipTrigger>
        <TooltipContent side="top">顶部提示</TooltipContent>
      </Tooltip>
      <div />
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">左侧</Button>
        </TooltipTrigger>
        <TooltipContent side="left">左侧提示</TooltipContent>
      </Tooltip>
      <div className="flex items-center justify-center">
        <span className="inline-flex size-9 items-center justify-center rounded-full border bg-background">
          <Info className="size-4 text-muted-foreground" />
        </span>
      </div>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">右侧</Button>
        </TooltipTrigger>
        <TooltipContent side="right">右侧提示</TooltipContent>
      </Tooltip>
      <div />
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">下方</Button>
        </TooltipTrigger>
        <TooltipContent side="bottom">底部提示</TooltipContent>
      </Tooltip>
      <div />
    </div>
  ),
}

export const DisabledReason: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="inline-flex">
          <Button disabled>提交审核</Button>
        </span>
      </TooltipTrigger>
      <TooltipContent>请先补齐客户手机号与拍摄档期</TooltipContent>
    </Tooltip>
  ),
}

export const KeyboardFocus: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          className="inline-flex size-9 items-center justify-center rounded-full border bg-background text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          type="button"
        >
          <Info className="size-4" />
        </button>
      </TooltipTrigger>
      <TooltipContent>支持 hover，也支持键盘 focus 触发</TooltipContent>
    </Tooltip>
  ),
}
