import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { EmptyState } from './empty-state'

describe('EmptyState', () => {
  it('shows an empty message and optional next action', async () => {
    const user = userEvent.setup()
    const onAction = vi.fn()

    render(
      <EmptyState
        actionLabel="新建营销活动"
        description="当前店铺还没有配置二销活动。"
        onAction={onAction}
        title="暂无营销活动"
      />,
    )

    expect(screen.getByRole('heading', { name: '暂无营销活动' })).toBeVisible()
    expect(screen.getByText('当前店铺还没有配置二销活动。')).toBeVisible()

    await user.click(screen.getByRole('button', { name: '新建营销活动' }))
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  it('renders custom illustration content without requiring an action', () => {
    render(<EmptyState illustration={<span data-testid="empty-illustration" />} title="暂无底片" />)

    expect(screen.getByTestId('empty-illustration')).toBeVisible()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('uses compact spacing for dense panels', () => {
    render(<EmptyState compact title="暂无筛选结果" />)

    expect(
      screen.getByRole('heading', { name: '暂无筛选结果' }).parentElement?.parentElement,
    ).toHaveClass('gap-2', 'py-6')
  })
})
