import type { Meta, StoryObj } from '@storybook/react'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select'

const meta = {
  title: 'Components/Select',
  component: Select,
  parameters: {
    docs: {
      description: {
        component: '基础单选下拉控件，适合状态、分类与结构化选项选择。',
      },
    },
  },
} satisfies Meta<typeof Select>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {
  render: () => (
    <div className="w-72">
      <Select defaultValue="pending">
        <SelectTrigger>
          <SelectValue placeholder="请选择处理状态" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="pending">待处理</SelectItem>
          <SelectItem value="processing">处理中</SelectItem>
          <SelectItem value="done">已完成</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
}

export const PlaceholderAndDisabled: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-4">
      <Select>
        <SelectTrigger>
          <SelectValue placeholder="请选择业务类型" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="portrait">肖像</SelectItem>
          <SelectItem value="travel">旅拍</SelectItem>
          <SelectItem value="wedding">婚纱</SelectItem>
        </SelectContent>
      </Select>
      <Select disabled>
        <SelectTrigger>
          <SelectValue placeholder="当前不可选择" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="a">A</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
}
