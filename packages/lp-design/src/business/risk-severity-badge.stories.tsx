import type { Meta, StoryObj } from '@storybook/react'

import { RiskSeverityBadge } from './risk-severity-badge'

const meta = {
  title: 'Business/RiskSeverityBadge',
  component: RiskSeverityBadge,
  parameters: {
    docs: {
      description: {
        component: '风险严重程度标签，用于风控中心、商户详情和财务审核中的紧凑风险提示。',
      },
    },
  },
  args: {
    deadline: '今日 18:00 前',
    owner: '平台运营',
    severity: 'high',
  },
} satisfies Meta<typeof RiskSeverityBadge>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const SeverityMatrix: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <RiskSeverityBadge owner="商家" severity="low" />
      <RiskSeverityBadge deadline="48 小时内" owner="商家" severity="medium" />
      <RiskSeverityBadge deadline="今日 18:00 前" owner="平台运营" severity="high" />
      <RiskSeverityBadge deadline="立即处理" owner="风控负责人" severity="critical" />
    </div>
  ),
}
