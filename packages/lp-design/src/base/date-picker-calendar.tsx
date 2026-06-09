import type { DateRange, Matcher } from 'react-day-picker'

import { match } from 'ts-pattern'

import { Calendar } from './calendar'

type DatePickerCalendarMode =
  | {
      /** 日历以单日期模式渲染。 */
      mode: 'single'
      /** 当前选中的单日期。 */
      selectedValue?: Date
      /** 单日期变更回调。 */
      onSelect: (value: Date | undefined) => void
    }
  | {
      /** 日历以日期范围模式渲染。 */
      mode: 'range'
      /** 当前选中的日期范围。 */
      selectedValue?: DateRange
      /** 日期范围变更回调。 */
      onSelect: (value: DateRange | undefined) => void
    }

type DatePickerCalendarProps = DatePickerCalendarMode & {
  /** 日历浮层的自定义 className。 */
  calendarClassName?: string
  /** 禁用选择的日期匹配规则。 */
  disabledDates?: Matcher | Matcher[]
  /** 默认展示月份。 */
  defaultMonth: Date
  /** 可选日期的起始月份。 */
  startMonth?: Date
  /** 可选日期的结束月份。 */
  endMonth?: Date
  /** 月份标题的展示方式。 */
  captionLayout?: 'label' | 'dropdown' | 'dropdown-months' | 'dropdown-years'
}

/** 根据 DatePicker 的模式渲染单选或范围选择日历。 */
function DatePickerCalendar({
  calendarClassName,
  captionLayout,
  defaultMonth,
  disabledDates,
  endMonth,
  startMonth,
  ...modeProps
}: DatePickerCalendarProps) {
  return match(modeProps)
    .with({ mode: 'range' }, ({ onSelect, selectedValue }) => (
      <Calendar
        captionLayout={captionLayout}
        className={calendarClassName}
        defaultMonth={defaultMonth}
        disabled={disabledDates}
        excludeDisabled
        mode="range"
        numberOfMonths={2}
        resetOnSelect
        endMonth={endMonth}
        selected={selectedValue}
        startMonth={startMonth}
        onSelect={onSelect}
      />
    ))
    .with({ mode: 'single' }, ({ onSelect, selectedValue }) => (
      <Calendar
        captionLayout={captionLayout}
        className={calendarClassName}
        defaultMonth={defaultMonth}
        disabled={disabledDates}
        endMonth={endMonth}
        mode="single"
        selected={selectedValue}
        startMonth={startMonth}
        onSelect={onSelect}
      />
    ))
    .exhaustive()
}

export { DatePickerCalendar }
export type { DatePickerCalendarProps }
