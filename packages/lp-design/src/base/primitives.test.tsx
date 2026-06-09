import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Input } from './input'
import { Label } from './label'
import { Separator } from './separator'
import { Skeleton } from './skeleton'

describe('base primitives', () => {
  it('associates label text with a form control', () => {
    render(
      <>
        <Label htmlFor="merchant-name">商户名称</Label>
        <Input id="merchant-name" />
      </>,
    )

    expect(screen.getByLabelText('商户名称')).toBeVisible()
    expect(screen.getByText('商户名称')).toHaveClass('text-sm', 'font-medium')
  })

  it('renders horizontal and vertical separators with public orientation classes', () => {
    render(
      <>
        <Separator decorative={false} />
        <Separator decorative={false} orientation="vertical" />
      </>,
    )

    const separators = screen.getAllByRole('separator')
    expect(separators[0]).toHaveAttribute('data-orientation', 'horizontal')
    expect(separators[0]).toHaveClass('h-px', 'w-full')
    expect(separators[1]).toHaveAttribute('data-orientation', 'vertical')
    expect(separators[1]).toHaveClass('h-full', 'w-px')
  })

  it('exposes skeleton loading state through the public animation classes', () => {
    render(<Skeleton aria-label="订单列表加载中" className="h-10" />)

    expect(screen.getByLabelText('订单列表加载中')).toHaveClass('animate-pulse', 'h-10')
  })
})
