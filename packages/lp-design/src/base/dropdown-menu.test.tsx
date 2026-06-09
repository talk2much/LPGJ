import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Button } from './button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './dropdown-menu'

describe('DropdownMenu', () => {
  it('opens menu content from the trigger and handles item actions', async () => {
    const user = userEvent.setup()
    const onArchive = vi.fn()

    render(
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button>更多操作</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>订单操作</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={onArchive}>归档订单</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    )

    await user.click(screen.getByRole('button', { name: '更多操作' }))

    expect(screen.getByText('订单操作')).toBeVisible()
    await user.click(screen.getByRole('menuitem', { name: '归档订单' }))
    expect(onArchive).toHaveBeenCalledTimes(1)
  })

  it('keeps disabled menu items from firing actions', async () => {
    const user = userEvent.setup()
    const onDelete = vi.fn()

    render(
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button>行操作</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem disabled onClick={onDelete}>
            删除订单
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    )

    await user.click(screen.getByRole('button', { name: '行操作' }))

    const item = screen.getByRole('menuitem', { name: '删除订单' })
    expect(item).toHaveAttribute('data-disabled')

    await user.click(item)
    expect(onDelete).not.toHaveBeenCalled()
  })
})
