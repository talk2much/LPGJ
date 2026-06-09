import type { DateRange, Matcher } from 'react-day-picker'

type DatePickerSharedProps = {
  /** 触发器外层的自定义 className。 */
  className?: string
  /** 日历浮层的自定义 className。 */
  calendarClassName?: string
  /** 未选择日期时展示的占位文案。 */
  placeholder?: string
  /** 是否禁用日期选择器。 */
  disabled?: boolean
  /** 是否只读展示日期值。 */
  readOnly?: boolean
  /** 禁用选择的日期匹配规则。 */
  disabledDates?: Matcher | Matcher[]
  /** 是否展示清空按钮。 */
  clearable?: boolean
  /** 日历默认打开的月份。 */
  defaultMonth?: Date
  /** 可选日期的起始月份。 */
  startMonth?: Date
  /** 可选日期的结束月份。 */
  endMonth?: Date
  /** 月份标题的展示方式。 */
  captionLayout?: 'label' | 'dropdown' | 'dropdown-months' | 'dropdown-years'
}

type DatePickerSingleProps = DatePickerSharedProps & {
  /** 使用单日期选择模式。 */
  mode?: 'single'
  /** 受控的单日期值。 */
  value?: Date
  /** 非受控模式下的默认单日期值。 */
  defaultValue?: Date
  /** 单日期变更时触发。 */
  onChange?: (value: Date | undefined) => void
}

type DatePickerRangeProps = DatePickerSharedProps & {
  /** 使用日期范围选择模式。 */
  mode: 'range'
  /** 受控的日期范围值。 */
  value?: DateRange
  /** 非受控模式下的默认日期范围值。 */
  defaultValue?: DateRange
  /** 日期范围变更时触发。 */
  onChange?: (value: DateRange | undefined) => void
  /** 范围选择的最小天数。 */
  min?: number
  /** 范围选择的最大天数。 */
  max?: number
}

type DatePickerProps = DatePickerSingleProps | DatePickerRangeProps

export type { DatePickerProps, DatePickerRangeProps, DatePickerSingleProps }
