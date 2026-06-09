import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Button } from './button'
import { FilterBar } from './filter-bar'
import { Input } from './input'

describe('FilterBar', () => {
  it('groups fields, active filters, and actions in a search landmark', async () => {
    const user = userEvent.setup()
    const onReset = vi.fn()
    const onRefresh = vi.fn()

    render(
      <FilterBar
        actions={<Button onClick={onRefresh}>刷新</Button>}
        activeFilters={<span>已筛选：待审核</span>}
        fields={<Input aria-label="商户名称" />}
        onReset={onReset}
      />,
    )

    expect(screen.getByRole('search', { name: '筛选条件' })).toBeVisible()
    expect(screen.getByRole('textbox', { name: '商户名称' })).toBeEnabled()
    expect(screen.getByText('已筛选：待审核')).toBeVisible()

    await user.click(screen.getByRole('button', { name: '清空筛选' }))
    await user.click(screen.getByRole('button', { name: '刷新' }))

    expect(onReset).toHaveBeenCalledTimes(1)
    expect(onRefresh).toHaveBeenCalledTimes(1)
  })

  it('marks the filter group busy and disables fields while loading', () => {
    render(<FilterBar disabled fields={<Input aria-label="订单编号" />} loading />)

    const search = screen.getByRole('search', { name: '筛选条件' })

    expect(search).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByRole('textbox', { name: '订单编号' })).toBeDisabled()
  })
})
