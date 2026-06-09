import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { I18nProvider } from '../i18n/i18n-provider'
import { DatePicker, formatDateRangeValue, formatDateValue } from './date-picker'

describe('date picker formatting helpers', () => {
  it('formats single date and complete range text', () => {
    expect(formatDateValue(new Date('2026-06-02'))).toBe('2026/06/02')
    expect(formatDateValue(new Date('2026-06-02'), 'en-US')).toBe('06/02/2026')
    expect(
      formatDateRangeValue({
        from: new Date('2026-06-02'),
        to: new Date('2026-06-08'),
      }),
    ).toBe('2026/06/02 - 2026/06/08')
  })

  it('marks an unfinished range with the expected end-date copy', () => {
    expect(
      formatDateRangeValue({
        from: new Date('2026-06-02'),
      }),
    ).toBe('2026/06/02 - 结束日期')
    expect(
      formatDateRangeValue(
        {
          from: new Date('2026-06-02'),
        },
        'en-US',
      ),
    ).toBe('06/02/2026 - End date')
  })

  it('formats missing single and range values as empty text', () => {
    expect(formatDateValue()).toBe('')
    expect(formatDateRangeValue()).toBe('')
  })
})

describe('DatePicker', () => {
  it('shows the selected single date and clear action', () => {
    render(<DatePicker value={new Date('2026-06-02')} />)

    expect(screen.getByRole('button', { name: '2026/06/02' })).toBeEnabled()
    expect(screen.getByRole('button', { name: '清空日期' })).toBeEnabled()
  })

  it('notifies the caller when a controlled single date is cleared', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(<DatePicker value={new Date('2026-06-02')} onChange={onChange} />)

    await user.click(screen.getByRole('button', { name: '清空日期' }))

    expect(onChange).toHaveBeenCalledWith(undefined)
  })

  it('shows the selected range text', () => {
    render(
      <DatePicker
        mode="range"
        value={{
          from: new Date('2026-06-01'),
          to: new Date('2026-06-07'),
        }}
      />,
    )

    expect(screen.getByRole('button', { name: '2026/06/01 - 2026/06/07' })).toBeVisible()
  })

  it('uses default placeholders when no value is selected', () => {
    render(
      <>
        <DatePicker />
        <DatePicker mode="range" />
      </>,
    )

    expect(screen.getByRole('button', { name: '选择日期' })).toBeVisible()
    expect(screen.getByRole('button', { name: '选择日期范围' })).toBeVisible()
  })

  it('uses localized placeholders and clear action labels', () => {
    render(
      <I18nProvider locale="en-US">
        <DatePicker value={new Date('2026-06-02')} />
        <DatePicker mode="range" />
      </I18nProvider>,
    )

    expect(screen.getByRole('button', { name: '06/02/2026' })).toBeVisible()
    expect(screen.getByRole('button', { name: 'Clear date' })).toBeEnabled()
    expect(screen.getByRole('button', { name: 'Select date range' })).toBeVisible()
  })

  it('clears uncontrolled single and range values back to their placeholders', async () => {
    const user = userEvent.setup()

    render(
      <>
        <DatePicker defaultValue={new Date('2026-06-02')} />
        <DatePicker
          defaultValue={{
            from: new Date('2026-06-01'),
            to: new Date('2026-06-07'),
          }}
          mode="range"
        />
      </>,
    )

    await user.click(screen.getAllByRole('button', { name: '清空日期' })[0])
    await user.click(screen.getAllByRole('button', { name: '清空日期' })[0])

    expect(screen.getByRole('button', { name: '选择日期' })).toBeVisible()
    expect(screen.getByRole('button', { name: '选择日期范围' })).toBeVisible()
  })

  it('exposes readonly semantics and disables direct interaction', () => {
    render(<DatePicker readOnly value={new Date('2026-06-02')} />)

    const trigger = screen.getByRole('button', { name: '2026/06/02' })
    const clearButton = screen.getByRole('button', { name: '清空日期' })

    expect(trigger).toBeDisabled()
    expect(trigger).toHaveAttribute('aria-readonly', 'true')
    expect(trigger).toHaveAttribute('data-readonly', 'true')
    expect(clearButton).toBeDisabled()
  })
})
