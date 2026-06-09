import type { Meta, StoryObj } from '@storybook/react'

import { Checkbox } from './checkbox'
import { Label } from './label'

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  parameters: {
    docs: {
      description: {
        component: '基础多选勾选控件，适合附加服务、协议确认和可叠加选项。',
      },
    },
  },
} satisfies Meta<typeof Checkbox>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Checkbox id="master-retouch" />
      <Label htmlFor="master-retouch">需要大师精修</Label>
    </div>
  ),
}

export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Checkbox id="checkbox-default" />
        <Label htmlFor="checkbox-default">默认状态</Label>
      </div>
      <div className="flex items-center gap-3">
        <Checkbox checked id="checkbox-checked" />
        <Label htmlFor="checkbox-checked">已勾选</Label>
      </div>
      <div className="flex items-center gap-3">
        <Checkbox aria-invalid checked id="checkbox-error" />
        <Label htmlFor="checkbox-error">错误态</Label>
      </div>
      <div className="flex items-center gap-3">
        <Checkbox disabled id="checkbox-disabled" />
        <Label htmlFor="checkbox-disabled">不可操作</Label>
      </div>
    </div>
  ),
}
