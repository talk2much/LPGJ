import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { Calendar } from './calendar'
import { DatePickerCalendar } from './date-picker-calendar'

describe('Calendar', () => {
  it('renders the default month with navigation controls and outside days', () => {
    render(<Calendar defaultMonth={new Date('2026-06-01')} />)

    expect(screen.getByText('June 2026')).toBeVisible()
    expect(screen.getByLabelText('Go to the Previous Month')).toBeVisible()
    expect(screen.getByLabelText('Go to the Next Month')).toBeVisible()
    expect(screen.getByRole('gridcell', { name: 'Sunday, May 31st, 2026' })).toBeVisible()
  })

  it('applies custom class names and custom chevron components', () => {
    render(
      <Calendar
        classNames={{ month_caption: 'custom-caption' }}
        components={{
          Chevron: ({ orientation }) => <span data-testid={`chevron-${orientation}`} />,
        }}
        defaultMonth={new Date('2026-06-01')}
      />,
    )

    expect(screen.getByText('June 2026').parentElement).toHaveClass('custom-caption')
    expect(screen.getByTestId('chevron-left')).toBeVisible()
    expect(screen.getByTestId('chevron-right')).toBeVisible()
  })
})

describe('DatePickerCalendar', () => {
  it('renders single date selection mode', () => {
    render(
      <DatePickerCalendar
        defaultMonth={new Date('2026-06-01')}
        mode="single"
        onSelect={vi.fn()}
        selectedValue={new Date('2026-06-02')}
      />,
    )

    expect(screen.getByRole('button', { name: 'Tuesday, June 2nd, 2026, selected' })).toBeVisible()
  })

  it('renders range date selection mode with two months', () => {
    render(
      <DatePickerCalendar
        defaultMonth={new Date('2026-06-01')}
        mode="range"
        onSelect={vi.fn()}
        selectedValue={{
          from: new Date('2026-06-02'),
          to: new Date('2026-06-08'),
        }}
      />,
    )

    expect(screen.getByText('June 2026')).toBeVisible()
    expect(screen.getByText('July 2026')).toBeVisible()
  })
})
