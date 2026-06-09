import type { DateRange } from 'react-day-picker'

const dateFormatter = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

function formatDateValue(value?: Date) {
  return value ? dateFormatter.format(value) : ''
}

function formatDateRangeValue(value?: DateRange) {
  if (!value?.from) {
    return ''
  }

  if (!value.to) {
    return `${formatDateValue(value.from)} - 结束日期`
  }

  return `${formatDateValue(value.from)} - ${formatDateValue(value.to)}`
}

export { formatDateRangeValue, formatDateValue }
