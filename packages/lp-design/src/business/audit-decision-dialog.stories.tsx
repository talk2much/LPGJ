import * as React from 'react'

import type { Meta, StoryObj } from '@storybook/react'

import { Button } from '../base/button'
import { AuditDecisionDialog } from './audit-decision-dialog'

const decisions = [
  { description: '确认材料完整，进入下一步处理。', label: '通过', value: 'approve' },
  { description: '材料缺失或信息不一致，需要退回补充。', label: '拒绝', value: 'reject' },
]

function AuditDialogDemo({
  error,
  reasonRequired = false,
  selected = 'approve',
  submitting = false,
}: {
  error?: React.ReactNode
  reasonRequired?: boolean
  selected?: string
  submitting?: boolean
}) {
  const [open, setOpen] = React.useState(true)
  const [decision, setDecision] = React.useState(selected)
  const [reason, setReason] = React.useState(reasonRequired ? '材料缺少订单收款凭证。' : '')

  return (
    <div className="min-h-96">
      <Button onClick={() => setOpen(true)} variant="outline">
        打开审核弹窗
      </Button>
      <AuditDecisionDialog
        decisions={decisions}
        error={error}
        onDecisionChange={setDecision}
        onOpenChange={setOpen}
        onReasonChange={setReason}
        onSubmit={() => undefined}
        open={open}
        reason={reason}
        reasonRequired={reasonRequired}
        selectedDecision={decision}
        subject="提现申请 ¥32,160.00，商家：海屿旅拍"
        submitLabel="提交审核结论"
        submitting={submitting}
        title="提现审核"
      />
    </div>
  )
}

const meta = {
  title: 'Business/AuditDecisionDialog',
  component: AuditDecisionDialog,
  parameters: {
    docs: {
      description: {
        component: '审核决策弹窗，用于商户、专家、提现和风控审核场景，不执行审核 API。',
      },
    },
  },
} satisfies Meta<typeof AuditDecisionDialog>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {
  render: () => <AuditDialogDemo />,
}

export const ReasonRequired: Story = {
  render: () => <AuditDialogDemo reasonRequired selected="reject" />,
}

export const Submitting: Story = {
  render: () => <AuditDialogDemo submitting />,
}

export const Error: Story = {
  render: () => <AuditDialogDemo error="审核提交失败，请保留当前输入后重试。" selected="reject" />,
}
