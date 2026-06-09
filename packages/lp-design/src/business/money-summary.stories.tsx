import type { Meta, StoryObj } from '@storybook/react'

import { MoneySummary } from './money-summary'

const meta = {
  title: 'Business/MoneySummary',
  component: MoneySummary,
  parameters: {
    docs: {
      description: {
        component: '资金摘要组件，用于展示余额、冻结、待结算和提现入口，不处理资金规则。',
      },
    },
  },
  args: {
    actionLabel: '申请提现',
    amounts: [
      { id: 'available', label: '可提现余额', value: '¥126,800.00' },
      { id: 'frozen', label: '冻结金额', note: '含 2 笔售后冻结', value: '¥8,420.00' },
      { id: 'settling', label: '待结算', note: '预计 T+1 结算', value: '¥32,160.00' },
    ],
    onAction: () => undefined,
    title: '商家资金摘要',
  },
} satisfies Meta<typeof MoneySummary>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const DisabledWithdraw: Story = {
  args: {
    disabledReason: '存在未处理售后冻结，暂不可提现。',
  },
}

export const Loading: Story = {
  args: {
    loading: true,
  },
}
