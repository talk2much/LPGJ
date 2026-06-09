import type { Meta, StoryObj } from '@storybook/react'

import { Label } from './label'
import { RadioGroup, RadioGroupItem } from './radio-group'

const meta = {
  title: 'Components/RadioGroup',
  component: RadioGroup,
  parameters: {
    docs: {
      description: {
        component: '基础单选组控件，适合审批结论、售后方案和互斥决策。',
      },
    },
  },
} satisfies Meta<typeof RadioGroup>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {
  render: () => (
    <RadioGroup className="max-w-md" defaultValue="approve">
      <div className="flex items-center gap-3">
        <RadioGroupItem id="approve" value="approve" />
        <Label htmlFor="approve">通过申请</Label>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroupItem id="revise" value="revise" />
        <Label htmlFor="revise">退回补充信息</Label>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroupItem id="reject" value="reject" />
        <Label htmlFor="reject">拒绝处理</Label>
      </div>
    </RadioGroup>
  ),
}

export const DisabledOption: Story = {
  render: () => (
    <RadioGroup className="max-w-md" defaultValue="approve">
      <div className="flex items-center gap-3">
        <RadioGroupItem id="approve-disabled" value="approve" />
        <Label htmlFor="approve-disabled">通过申请</Label>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroupItem disabled id="reject-disabled" value="reject" />
        <Label htmlFor="reject-disabled">当前不可选择</Label>
      </div>
    </RadioGroup>
  ),
}
