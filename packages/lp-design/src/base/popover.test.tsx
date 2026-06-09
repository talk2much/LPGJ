import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from './popover'

describe('Popover', () => {
  it('opens semantic surface content from the trigger', async () => {
    const user = userEvent.setup()

    render(
      <Popover>
        <PopoverTrigger asChild>
          <button type="button">打开快捷筛选</button>
        </PopoverTrigger>
        <PopoverContent align="start">快捷筛选</PopoverContent>
      </Popover>,
    )

    await user.click(screen.getByRole('button', { name: '打开快捷筛选' }))

    const content = screen.getByText('快捷筛选')
    expect(content).toBeVisible()
    expect(content).toHaveClass('bg-popover', 'text-popover-foreground')
  })

  it('supports an in-panel close action', async () => {
    const user = userEvent.setup()

    render(
      <Popover>
        <PopoverTrigger asChild>
          <button type="button">打开筛选</button>
        </PopoverTrigger>
        <PopoverContent>
          <span>快捷筛选</span>
          <PopoverClose asChild>
            <button type="button">完成</button>
          </PopoverClose>
        </PopoverContent>
      </Popover>,
    )

    await user.click(screen.getByRole('button', { name: '打开筛选' }))
    await user.click(screen.getByRole('button', { name: '完成' }))

    await waitFor(() => {
      expect(screen.queryByText('快捷筛选')).not.toBeInTheDocument()
    })
  })
})
