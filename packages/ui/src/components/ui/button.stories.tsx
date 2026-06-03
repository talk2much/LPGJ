import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react'
import { CheckCircle2, Download, Filter, Loader2, Trash2 } from 'lucide-react'

import { Button } from './button'

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    docs: {
      description: {
        component:
          '通用 Web 基础动作控件。尺寸与颜色统一由 `component.button.*` alias 驱动；交互状态参考 shadcn/ui，并保留当前品牌主色。',
      },
    },
  },
  args: {
    children: '保存更改',
    variant: 'default',
    size: 'default',
    disabled: false,
    loading: false,
  },
  argTypes: {
    asChild: {
      control: false,
    },
    className: {
      control: false,
    },
    leadingIcon: {
      control: false,
    },
    trailingIcon: {
      control: false,
    },
    onClick: {
      action: 'clicked',
    },
  },
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const OutlineWithIcon: Story = {
  args: {
    children: '导出明细',
    variant: 'outline',
    leadingIcon: <Download className="size-4" />,
  },
}

export const Secondary: Story = {
  args: {
    children: '已校验',
    variant: 'secondary',
    trailingIcon: <CheckCircle2 className="size-4" />,
  },
}

export const Ghost: Story = {
  args: {
    children: '稍后处理',
    variant: 'ghost',
  },
}

export const Destructive: Story = {
  args: {
    children: '删除订单',
    variant: 'destructive',
    leadingIcon: <Trash2 className="size-4" />,
  },
}

export const Link: Story = {
  args: {
    children: '查看操作日志',
    variant: 'link',
  },
}

export const Loading: Story = {
  args: {
    children: '提交审核',
    loading: true,
    loadingText: '提交中',
  },
}

export const IconOnly: Story = {
  args: {
    children: undefined,
    'aria-label': '打开筛选',
    size: 'icon',
    variant: 'ghost',
  },
  render: (args: ComponentProps<typeof Button>) => (
    <Button {...args}>
      <Filter className="size-4" />
    </Button>
  ),
}

export const SizeMatrix: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">行内操作</Button>
      <Button size="default">默认动作</Button>
      <Button size="lg">关键确认</Button>
      <Button aria-label="打开筛选" size="icon" variant="ghost">
        <Filter className="size-4" />
      </Button>
    </div>
  ),
}

export const StateGallery: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-3">
        <Button>保存更改</Button>
        <Button leadingIcon={<Download className="size-4" />} variant="outline">
          导出明细
        </Button>
        <Button trailingIcon={<CheckCircle2 className="size-4" />} variant="secondary">
          已校验
        </Button>
        <Button leadingIcon={<Trash2 className="size-4" />} variant="destructive">
          删除订单
        </Button>
        <Button variant="ghost">稍后处理</Button>
        <Button variant="link">查看日志</Button>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button loading>提交审核</Button>
        <Button loading loadingText="导出中" variant="outline">
          导出明细
        </Button>
        <Button disabled variant="outline">
          等待选择底片
        </Button>
        <Button aria-label="加载中" size="icon" variant="ghost">
          <Loader2 className="size-4 animate-spin" />
        </Button>
      </div>
    </div>
  ),
}
