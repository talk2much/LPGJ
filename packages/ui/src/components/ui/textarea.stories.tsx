import type { Meta, StoryObj } from '@storybook/react'

import { Textarea } from './textarea'

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  parameters: {
    docs: {
      description: {
        component: '基础多行录入控件，适合备注、审批意见和返修说明。',
      },
    },
  },
  args: {
    placeholder: '请补充返修要求，例如肤色、瑕疵处理和交付时间',
  },
} satisfies Meta<typeof Textarea>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const States: Story = {
  render: (args) => (
    <div className="flex max-w-xl flex-col gap-4">
      <Textarea {...args} />
      <Textarea
        defaultValue="客户希望整体肤色更通透，保留衣服纹理，脸部痘印轻微处理即可。（只读）"
        readOnly
      />
      <Textarea aria-invalid defaultValue="请尽快处理" />
      <Textarea disabled defaultValue="该字段当前已禁用" />
    </div>
  ),
}
