import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { I18nProvider } from '../i18n/i18n-provider'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './dialog'

describe('Dialog', () => {
  it('opens a labeled dialog with description, close action, and footer content', async () => {
    const user = userEvent.setup()

    render(
      <Dialog>
        <DialogTrigger asChild>
          <button type="button">打开审核弹窗</button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>确认提交审核？</DialogTitle>
            <DialogDescription>提交后不可撤回。</DialogDescription>
          </DialogHeader>
          <DialogFooter>底部操作</DialogFooter>
        </DialogContent>
      </Dialog>,
    )

    await user.click(screen.getByRole('button', { name: '打开审核弹窗' }))

    const dialog = screen.getByRole('dialog', { name: '确认提交审核？' })
    expect(dialog).toBeVisible()
    expect(screen.getByText('提交后不可撤回。')).toBeVisible()
    expect(screen.getByText('底部操作')).toBeVisible()
    expect(screen.getByRole('button', { name: '关闭' })).toBeVisible()
  })

  it('uses localized close label from the i18n provider', async () => {
    const user = userEvent.setup()

    render(
      <I18nProvider locale="en-US">
        <Dialog>
          <DialogTrigger>Open dialog</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Archive merchant</DialogTitle>
              <DialogDescription>Archive the selected merchant.</DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </I18nProvider>,
    )

    await user.click(screen.getByRole('button', { name: 'Open dialog' }))

    expect(screen.getByRole('button', { name: 'Close' })).toBeVisible()
  })
})
