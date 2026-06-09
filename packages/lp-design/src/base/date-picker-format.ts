import type { DateRange } from 'react-day-picker'

import { type Locale, defaultMessages } from '../i18n'

const defaultLocale: Locale = 'zh-CN'

function createDateFormatter(locale: Locale) {
  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

function formatDateValue(value?: Date, locale: Locale = defaultLocale) {
  return value ? createDateFormatter(locale).format(value) : ''
}

function formatDateRangeValue(
  value?: DateRange,
  locale: Locale = defaultLocale,
  rangeEndLabel = defaultMessages[locale]['datePicker.rangeEnd'],
) {
  if (!value?.from) {
    return ''
  }

  if (!value.to) {
    return `${formatDateValue(value.from, locale)} - ${rangeEndLabel}`
  }

  return `${formatDateValue(value.from, locale)} - ${formatDateValue(value.to, locale)}`
}

export { formatDateRangeValue, formatDateValue }
