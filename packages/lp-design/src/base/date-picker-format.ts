import type { DateRange } from 'react-day-picker'

import type { Locale } from '../i18n'

const defaultLocale: Locale = 'zh-CN'

const rangeEndLabels: Record<Locale, string> = {
  'en-US': 'End date',
  'zh-CN': '结束日期',
}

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

function formatDateRangeValue(value?: DateRange, locale: Locale = defaultLocale) {
  if (!value?.from) {
    return ''
  }

  if (!value.to) {
    return `${formatDateValue(value.from, locale)} - ${rangeEndLabels[locale]}`
  }

  return `${formatDateValue(value.from, locale)} - ${formatDateValue(value.to, locale)}`
}

export { formatDateRangeValue, formatDateValue }
