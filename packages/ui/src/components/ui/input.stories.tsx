import type { Meta, StoryObj } from '@storybook/react'

import { Input } from './input'

const meta = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    docs: {
      description: {
        component: '基础单行录入控件，与 Button、SelectTrigger 共用统一 Web 表单基线。',
      },
    },
  },
  args: {
    placeholder: '请输入客户姓名',
    disabled: false,
  },
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const States: Story = {
  render: (args) => (
    <div className="flex max-w-md flex-col gap-4">
      <Input {...args} />
      <Input defaultValue="LP20260602001（只读）" readOnly />
      <Input aria-invalid defaultValue="格式错误的订单号" />
      <Input disabled placeholder="禁用状态" />
    </div>
  ),
}
