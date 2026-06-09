import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Button, buttonVariants } from './button'

describe('buttonVariants', () => {
  it('uses the default web baseline size tokens', () => {
    const classes = buttonVariants({ size: 'default', variant: 'default' })

    expect(classes).toMatch(/h-\[var\(--component-button-height-default\)\]/)
    expect(classes).toMatch(/min-w-\[var\(--component-button-height-default\)\]/)
    expect(classes).toMatch(/rounded-\[var\(--component-button-radius-default\)\]/)
    expect(classes).toMatch(/text-\[length:var\(--component-button-font-size-default\)\]/)
  })

  it('links size variants to their radius tokens', () => {
    expect(buttonVariants({ size: 'sm' })).toMatch(
      /rounded-\[var\(--component-button-radius-sm\)\]/,
    )
    expect(buttonVariants({ size: 'lg' })).toMatch(
      /rounded-\[var\(--component-button-radius-lg\)\]/,
    )
    expect(buttonVariants({ size: 'icon' })).toMatch(
      /rounded-\[var\(--component-button-radius-icon\)\]/,
    )
  })

  it('uses component button alias tokens for color variants', () => {
    expect(buttonVariants({ variant: 'secondary' })).toMatch(
      /bg-\[color:var\(--component-button-secondary-bg\)\]/,
    )
    expect(buttonVariants({ variant: 'outline' })).toMatch(
      /border-\[color:var\(--component-button-outline-border\)\]/,
    )
    expect(buttonVariants({ variant: 'ghost' })).toMatch(
      /hover:bg-\[color:var\(--component-button-ghost-hover-bg\)\]/,
    )
    expect(buttonVariants({ variant: 'destructive' })).toMatch(
      /bg-\[color:var\(--component-button-destructive-bg\)\]/,
    )
    expect(buttonVariants({ variant: 'link' })).toMatch(
      /text-\[color:var\(--component-button-link-text\)\]/,
    )
  })
})

describe('Button', () => {
  it('shows loading text, busy state, and disables interaction', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(
      <Button loading loadingText="提交中" onClick={onClick}>
        提交审核
      </Button>,
    )

    const button = screen.getByRole('button', { name: /提交中/ })
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')
    expect(button.querySelector('.animate-spin')).toBeInTheDocument()

    await user.click(button)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('keeps leading and trailing icons around the visible label', () => {
    render(
      <Button
        leadingIcon={<span data-testid="leading-icon">L</span>}
        trailingIcon={<span data-testid="trailing-icon">T</span>}
      >
        保存更改
      </Button>,
    )

    const button = screen.getByRole('button', { name: 'L 保存更改 T' })
    const leadingIcon = screen.getByTestId('leading-icon')
    const label = screen.getByText('保存更改')
    const trailingIcon = screen.getByTestId('trailing-icon')

    expect(button).toContainElement(leadingIcon)
    expect(button).toContainElement(label)
    expect(button).toContainElement(trailingIcon)
    expect(leadingIcon.compareDocumentPosition(label)).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
    expect(label.compareDocumentPosition(trailingIcon)).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
  })

  it('passes disabled semantics to child controls when rendered asChild', () => {
    render(
      <Button asChild disabled>
        <a href="/orders">打开订单</a>
      </Button>,
    )

    const link = screen.getByRole('link', { name: '打开订单' })
    expect(link).toHaveAttribute('aria-disabled', 'true')
    expect(link).toHaveAttribute('data-disabled')
    expect(link).not.toHaveAttribute('type')
  })
})
