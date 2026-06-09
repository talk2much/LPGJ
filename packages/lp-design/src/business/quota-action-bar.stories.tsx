import type { Meta, StoryObj } from '@storybook/react'

import { QuotaActionBar } from './quota-action-bar'

const meta = {
  title: 'Business/QuotaActionBar',
  component: QuotaActionBar,
  parameters: {
    docs: {
      description: {
        component: '底片候选配额和启动生产动作栏，只展示启动条件和禁用原因，不判断套餐权益。',
      },
    },
  },
  args: {
    actionLabel: '启动大师精修',
    className: 'static shadow-none',
    onAction: () => undefined,
    requiredCount: 5,
    selectedCount: 5,
    totalUploadCount: 120,
    uploadedCount: 120,
  },
} satisfies Meta<typeof QuotaActionBar>

export default meta

type Story = StoryObj<typeof meta>

export const Ready: Story = {}

export const Disabled: Story = {
  args: {
    disabledReason: '还需选择 2 张大师精修候选',
    selectedCount: 3,
  },
}

export const Submitting: Story = {
  args: {
    submitting: true,
  },
}

export const Error: Story = {
  args: {
    error: '启动失败，生产队列暂不可用。',
  },
}
