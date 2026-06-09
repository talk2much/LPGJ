import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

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
})
