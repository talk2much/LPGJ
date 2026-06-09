import * as React from 'react'

import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { z } from 'zod'

import { FormErrorSummary, mapServerErrorsToFields, normalizeFormError, useLpForm } from './index'

const auditSchema = z.object({
  amount: z.number().min(1, '提现金额必须大于 0'),
  approved: z.boolean(),
  decision: z.enum(['approve', 'reject'], {
    required_error: '请选择审核结论',
  }),
  reason: z.string().min(1, '请填写拒绝原因'),
  reviewDate: z.date({
    required_error: '请选择复核日期',
  }),
})

type AuditFormValue = z.infer<typeof auditSchema>

function AuditForm({
  formError,
  initialReviewDate,
  onSubmit,
}: {
  formError?: React.ReactNode
  initialReviewDate?: Date
  onSubmit: (value: AuditFormValue) => Promise<void> | void
}) {
  const form = useLpForm({
    defaultValues: {
      amount: 0,
      approved: false,
      decision: 'reject',
      reason: '',
      reviewDate: initialReviewDate,
    } as AuditFormValue,
    validators: {
      onChange: auditSchema,
    },
    onSubmit: async ({ value }) => {
      await onSubmit(value)
    },
  })

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        event.stopPropagation()
        form.handleSubmit()
      }}
    >
      <FormErrorSummary error={formError} />
      <form.AppField
        name="reason"
        children={(field) => (
          <field.TextareaField
            description="拒绝时必须填写，提交失败后应保留输入。"
            label="拒绝原因"
            required
          />
        )}
      />
      <form.AppField
        name="amount"
        children={(field) => (
          <field.NumberField
            description="只展示页面传入的金额单位，不处理资金规则。"
            label="提现金额"
            required
            unit="元"
          />
        )}
      />
      <form.AppField
        name="decision"
        children={(field) => (
          <field.SelectField
            label="审核结论"
            options={[
              { label: '通过', value: 'approve' },
              { label: '拒绝', value: 'reject' },
            ]}
            placeholder="请选择审核结论"
            required
          />
        )}
      />
      <form.AppField
        name="approved"
        children={(field) => <field.CheckboxField label="已复核申请材料" />}
      />
      <form.AppField
        name="reviewDate"
        children={(field) => <field.DateField label="复核日期" required />}
      />
      <form.AppForm>
        <form.SubmitButton>提交审核结果</form.SubmitButton>
      </form.AppForm>
    </form>
  )
}

describe('lp-form TanStack form foundation', () => {
  it('renders accessible field metadata and blocks invalid submissions with zod messages', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()

    render(<AuditForm onSubmit={onSubmit} />)

    expect(screen.getByLabelText('拒绝原因')).toHaveAccessibleDescription(
      '拒绝时必须填写，提交失败后应保留输入。',
    )
    expect(screen.getAllByText('必填')).toHaveLength(4)
    expect(screen.getByText('元')).toBeInTheDocument()

    await user.type(screen.getByLabelText('拒绝原因'), '临时原因')
    await user.clear(screen.getByLabelText('拒绝原因'))
    await user.click(screen.getByRole('button', { name: '提交审核结果' }))

    expect(await screen.findByText('请填写拒绝原因')).toBeInTheDocument()
    expect(screen.getByText('提现金额必须大于 0')).toBeInTheDocument()
    expect(screen.getByText('请选择复核日期')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('submits valid values once while the form is submitting', async () => {
    const user = userEvent.setup()
    let resolveSubmit!: () => void
    const onSubmit = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveSubmit = resolve
        }),
    )

    render(<AuditForm initialReviewDate={new Date('2026-06-09')} onSubmit={onSubmit} />)

    await user.type(screen.getByLabelText('拒绝原因'), '材料缺少收款凭证')
    await user.clear(screen.getByLabelText('提现金额'))
    await user.type(screen.getByLabelText('提现金额'), '1280')
    await user.click(screen.getByLabelText('已复核申请材料'))

    const submitButton = screen.getByRole('button', { name: '提交审核结果' })
    await user.click(submitButton)
    await user.click(submitButton)

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1))
    expect(submitButton).toBeDisabled()
    expect(screen.getByRole('button', { name: /处理中/ })).toBeInTheDocument()

    resolveSubmit()
    await waitFor(() => expect(submitButton).not.toBeDisabled())
  })

  it('normalizes server field errors and unknown form errors', () => {
    expect(
      mapServerErrorsToFields([
        { field: 'reason', message: '拒绝原因不能少于 5 个字' },
        { field: 'amount', message: '提现金额超过可用余额' },
      ]),
    ).toEqual({
      amount: ['提现金额超过可用余额'],
      reason: ['拒绝原因不能少于 5 个字'],
    })

    expect(normalizeFormError('服务暂时不可用')).toEqual({
      message: '服务暂时不可用',
    })
    expect(normalizeFormError({ message: '审核对象状态已变化' })).toEqual({
      message: '审核对象状态已变化',
    })
  })

  it('renders a form-level error summary for unmapped server errors', () => {
    render(<AuditForm formError="审核对象状态已变化，请刷新后重试。" onSubmit={vi.fn()} />)

    expect(screen.getByRole('alert')).toHaveTextContent('审核对象状态已变化，请刷新后重试。')
  })
})
