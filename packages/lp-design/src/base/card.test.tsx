import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './card'

describe('Card', () => {
  it('renders semantic slots with the default surface classes', () => {
    const { container } = render(
      <Card>
        <CardHeader>
          <CardTitle>今日新增订单</CardTitle>
          <CardDescription>截止 18:00</CardDescription>
        </CardHeader>
        <CardContent>128</CardContent>
        <CardFooter>较昨日 +12%</CardFooter>
      </Card>,
    )

    expect(container.firstChild).toHaveClass('bg-card', 'text-card-foreground')
    expect(screen.getByRole('heading', { level: 3, name: '今日新增订单' })).toBeVisible()
    expect(screen.getByText('截止 18:00')).toBeVisible()
    expect(screen.getByText('128')).toBeVisible()
    expect(screen.getByText('较昨日 +12%')).toBeVisible()
  })
})
