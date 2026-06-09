import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './tooltip'

describe('Tooltip', () => {
  it('shows the message when the trigger is hovered', async () => {
    const user = userEvent.setup()

    render(
      <TooltipProvider delayDuration={0}>
        <Tooltip>
          <TooltipTrigger asChild>
            <button type="button">客户手机号</button>
          </TooltipTrigger>
          <TooltipContent>请先补齐客户手机号</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    )

    await user.hover(screen.getByRole('button', { name: '客户手机号' }))

    const tooltip = await screen.findByRole('tooltip')
    expect(tooltip).toHaveTextContent('请先补齐客户手机号')
    const visibleContent = screen
      .getAllByText('请先补齐客户手机号')
      .find((element) => element.className.includes('bg-primary'))

    expect(visibleContent).toHaveClass('bg-primary', 'text-primary-foreground')
  })
})
