import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { RefreshCw } from 'lucide-react'
import { describe, expect, it, vi } from 'vitest'

import { IconButton } from './icon-button'

describe('IconButton', () => {
  it('uses the label as the accessible button name and triggers the action', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(<IconButton icon={<RefreshCw />} label="刷新订单" onClick={onClick} />)

    await user.click(screen.getByRole('button', { name: '刷新订单' }))

    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('keeps a disabled reason available to assistive technology', () => {
    render(
      <IconButton
        disabled
        disabledReason="当前订单未完成底片上传"
        icon={<RefreshCw />}
        label="重新分流"
      />,
    )

    const button = screen.getByRole('button', { name: '重新分流' })
    const reason = screen.getByText('当前订单未完成底片上传')

    expect(button).toBeDisabled()
    expect(button).toHaveAccessibleDescription('当前订单未完成底片上传')
    expect(reason).toHaveClass('sr-only')
  })
})
