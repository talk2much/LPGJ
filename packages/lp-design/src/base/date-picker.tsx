import * as React from 'react'
import type { DateRange } from 'react-day-picker'

import { match } from 'ts-pattern'

import { useI18n } from '../i18n'
import { DatePickerCalendar } from './date-picker-calendar'
import { formatDateRangeValue, formatDateValue } from './date-picker-format'
import { DatePickerTrigger } from './date-picker-trigger'
import type {
  DatePickerProps,
  DatePickerRangeProps,
  DatePickerSingleProps,
} from './date-picker-types'
import { Popover, PopoverContent } from './popover'

/** 支持单日期和日期范围选择的弹出式日期选择器。 */
function DatePicker(props: DatePickerProps) {
  const { locale, t } = useI18n()
  const {
    className,
    calendarClassName,
    placeholder,
    disabled = false,
    readOnly = false,
    disabledDates,
    clearable = true,
    defaultMonth,
    startMonth,
    endMonth,
    captionLayout = 'label',
  } = props
  const isRange = props.mode === 'range'
  const isControlled = Object.prototype.hasOwnProperty.call(props, 'value')
  const isNonInteractive = disabled || readOnly
  const [open, setOpen] = React.useState(false)
  const [singleValue, setSingleValue] = React.useState<Date | undefined>(
    props.mode === 'range' ? undefined : props.defaultValue,
  )
  const [rangeValue, setRangeValue] = React.useState<DateRange | undefined>(
    props.mode === 'range' ? props.defaultValue : undefined,
  )

  const selectedSingleValue = isRange ? undefined : isControlled ? props.value : singleValue
  const selectedRangeValue = isRange ? (isControlled ? props.value : rangeValue) : undefined
  const hasValue = isRange
    ? Boolean(selectedRangeValue?.from || selectedRangeValue?.to)
    : Boolean(selectedSingleValue)
  const triggerText = match({ isRange })
    .with(
      { isRange: true },
      () =>
        formatDateRangeValue(selectedRangeValue, locale, t('datePicker.rangeEnd')) ||
        placeholder ||
        t('datePicker.placeholder.range'),
    )
    .with(
      { isRange: false },
      () =>
        formatDateValue(selectedSingleValue, locale) ||
        placeholder ||
        t('datePicker.placeholder.single'),
    )
    .exhaustive()
  const calendarDefaultMonth =
    defaultMonth ??
    (isRange ? (selectedRangeValue?.from ?? new Date()) : (selectedSingleValue ?? new Date()))

  const handleSingleSelect = React.useCallback(
    (value: Date | undefined) => {
      if (!isControlled) {
        setSingleValue(value)
      }

      if (!isRange) {
        props.onChange?.(value)
      }

      if (value) {
        setOpen(false)
      }
    },
    [isControlled, isRange, props],
  )

  const handleRangeSelect = React.useCallback(
    (value: DateRange | undefined) => {
      if (!isControlled) {
        setRangeValue(value)
      }

      if (isRange) {
        props.onChange?.(value)
      }

      if (value?.from && value.to) {
        setOpen(false)
      }
    },
    [isControlled, isRange, props],
  )

  const handleClear = React.useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault()
      event.stopPropagation()

      if (isNonInteractive) {
        return
      }

      match({ isRange })
        .with({ isRange: true }, () => {
          if (!isControlled) {
            setRangeValue(undefined)
          }

          props.onChange?.(undefined)
        })
        .with({ isRange: false }, () => {
          if (!isControlled) {
            setSingleValue(undefined)
          }

          props.onChange?.(undefined)
        })
        .exhaustive()

      setOpen(false)
    },
    [isControlled, isNonInteractive, isRange, props],
  )

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <DatePickerTrigger
        className={className}
        clearable={clearable}
        disabled={disabled}
        hasValue={hasValue}
        readOnly={readOnly}
        triggerText={triggerText}
        onClear={handleClear}
        clearLabel={t('datePicker.clear')}
      />
      <PopoverContent align="start" className="w-auto p-0" sideOffset={4}>
        {isRange ? (
          <DatePickerCalendar
            calendarClassName={calendarClassName}
            captionLayout={captionLayout}
            defaultMonth={calendarDefaultMonth}
            disabledDates={disabledDates}
            endMonth={endMonth}
            mode="range"
            selectedValue={selectedRangeValue}
            startMonth={startMonth}
            onSelect={handleRangeSelect}
          />
        ) : (
          <DatePickerCalendar
            calendarClassName={calendarClassName}
            captionLayout={captionLayout}
            defaultMonth={calendarDefaultMonth}
            disabledDates={disabledDates}
            endMonth={endMonth}
            mode="single"
            selectedValue={selectedSingleValue}
            startMonth={startMonth}
            onSelect={handleSingleSelect}
          />
        )}
      </PopoverContent>
    </Popover>
  )
}

export { DatePicker, formatDateRangeValue, formatDateValue }
export type { DatePickerProps, DatePickerRangeProps, DatePickerSingleProps }
