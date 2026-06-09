import type { Meta, StoryObj } from '@storybook/react'
import { X } from 'lucide-react'

import { Button } from './button'
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from './popover'

const meta = {
  title: 'Components/Popover',
  component: PopoverContent,
  parameters: {
    docs: {
      description: {
        component: '基础浮层面板，适合轻量筛选、快捷操作和行内补充信息。',
      },
    },
  },
} satisfies Meta<typeof PopoverContent>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">打开浮层</Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="text-sm font-medium">快捷筛选</div>
              <div className="text-sm text-muted-foreground">
                适合承载轻量条件，不适合复杂多步骤表单。
              </div>
            </div>
            <PopoverClose asChild>
              <Button aria-label="关闭浮层" size="icon" variant="ghost">
                <X className="size-4" />
              </Button>
            </PopoverClose>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  ),
}

export const FilterPanel: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">筛选订单</Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-96">
        <div className="space-y-4">
          <div>
            <div className="text-sm font-medium">订单状态</div>
            <div className="mt-2 flex flex-wrap gap-2">
              <Button size="sm" variant="secondary">
                待确认
              </Button>
              <Button size="sm" variant="outline">
                待排期
              </Button>
              <Button size="sm" variant="outline">
                待精修
              </Button>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <PopoverClose asChild>
              <Button size="sm" variant="outline">
                重置
              </Button>
            </PopoverClose>
            <PopoverClose asChild>
              <Button size="sm">应用筛选</Button>
            </PopoverClose>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  ),
}
