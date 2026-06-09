import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { I18nProvider } from '../i18n/i18n-provider'
import { ConfirmDialog } from './confirm-dialog'

describe('ConfirmDialog', () => {
  it('confirms a dangerous action from an open dialog', async () => {
    const user = userEvent.setup()
    const onConfirm = vi.fn()
    const onOpenChange = vi.fn()

    render(
      <ConfirmDialog
        confirmLabel="冻结商户"
        description="冻结后商户将无法继续处理订单。"
        onConfirm={onConfirm}
        onOpenChange={onOpenChange}
        open
        title="确认冻结商户？"
        variant="destructive"
      />,
    )

    expect(screen.getByRole('dialog', { name: '确认冻结商户？' })).toBeVisible()

    await user.click(screen.getByRole('button', { name: '冻结商户' }))

    expect(onConfirm).toHaveBeenCalledTimes(1)
  })

  it('disables repeated confirmation while submitting and keeps the error visible', () => {
    render(
      <ConfirmDialog
        confirmLabel="强制完成"
        description="该操作会跳过剩余生产节点。"
        error="任务状态已变化，请刷新后重试。"
        isSubmitting
        onConfirm={vi.fn()}
        onOpenChange={vi.fn()}
        open
        title="确认强制完成任务？"
      />,
    )

    expect(screen.getByText('任务状态已变化，请刷新后重试。')).toBeVisible()
    expect(screen.getByRole('button', { name: /处理中/ })).toBeDisabled()
  })

  it('closes from the cancel action and supports disabled confirmation reasons', async () => {
    const user = userEvent.setup()
    const onConfirm = vi.fn()
    const onOpenChange = vi.fn()

    render(
      <ConfirmDialog
        confirmLabel="确认下线"
        description="下线后该商户不可继续售卖。"
        disabledReason="该商户还有未完成订单。"
        onConfirm={onConfirm}
        onOpenChange={onOpenChange}
        open
        title="确认下线商户？"
      />,
    )

    const confirmButton = screen.getByRole('button', { name: '确认下线' })
    expect(confirmButton).toBeDisabled()
    expect(confirmButton).toHaveAccessibleDescription('该商户还有未完成订单。')

    await user.click(screen.getByRole('button', { name: '取消' }))

    expect(onOpenChange).toHaveBeenCalledWith(false)
    expect(onConfirm).not.toHaveBeenCalled()
  })

  it('uses localized fallback labels for cancel and loading states', () => {
    render(
      <I18nProvider locale="en-US">
        <ConfirmDialog
          confirmLabel="Force complete"
          description="This operation skips remaining production steps."
          isSubmitting
          onConfirm={vi.fn()}
          onOpenChange={vi.fn()}
          open
          title="Force complete task?"
        />
      </I18nProvider>,
    )

    expect(screen.getByRole('button', { name: 'Cancel' })).toBeDisabled()
    expect(screen.getByRole('button', { name: /Processing/ })).toBeDisabled()
  })
})
