import * as React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

import assert from 'node:assert/strict'
import test from 'node:test'

import { DatePicker, formatDateRangeValue, formatDateValue } from './date-picker'

test('date helpers format single date and range text', () => {
  assert.equal(formatDateValue(new Date('2026-06-02')), '2026/06/02')
  assert.equal(
    formatDateRangeValue({
      from: new Date('2026-06-02'),
      to: new Date('2026-06-08'),
    }),
    '2026/06/02 - 2026/06/08',
  )
})

test('single date picker renders selected value and clear action', () => {
  const html = renderToStaticMarkup(<DatePicker value={new Date('2026-06-02')} />)

  assert.match(html, /2026\/06\/02/)
  assert.match(html, /aria-label="清空日期"/)
  assert.match(html, /bg-card/)
  assert.match(html, /CalendarDays|calendar-days|lucide-calendar-days/)
})

test('range date picker renders formatted range text', () => {
  const html = renderToStaticMarkup(
    <DatePicker
      mode="range"
      value={{
        from: new Date('2026-06-01'),
        to: new Date('2026-06-07'),
      }}
    />,
  )

  assert.match(html, /2026\/06\/01 - 2026\/06\/07/)
})

test('readonly date picker exposes readonly semantics', () => {
  const html = renderToStaticMarkup(<DatePicker readOnly value={new Date('2026-06-02')} />)

  assert.match(html, /aria-readonly="true"/)
  assert.match(html, /data-readonly="true"/)
})
