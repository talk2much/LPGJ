import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { StatusBadge } from './status-badge'

describe('StatusBadge', () => {
  it('renders a compact status label with an accessible description', () => {
    render(
      <StatusBadge
        description="精修专家已接单，正在处理第一批照片。"
        label="生产中"
        status="retouching"
        tone="info"
      />,
    )

    const status = screen.getByText('生产中')

    expect(status).toBeVisible()
    expect(status).toHaveAccessibleDescription('精修专家已接单，正在处理第一批照片。')
  })

  it('supports danger tone for risk and exception states', () => {
    render(<StatusBadge label="高风险" tone="danger" />)

    expect(screen.getByText('高风险')).toHaveClass('border-destructive/30')
  })
})
