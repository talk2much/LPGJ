import * as React from 'react'
import type { DateRange, Matcher } from 'react-day-picker'

import * as PopoverPrimitive from '@radix-ui/react-popover'
import { CalendarDays, X } from 'lucide-react'

import { cn } from '../../lib/utils'
import { Calendar } from './calendar'
import { formControlTriggerClasses } from './form-control'

type DatePickerSharedProps = {
  className?: string
  calendarClassName?: string
  placeholder?: string
  disabled?: boolean
  disabledDates?: Matcher | Matcher[]
  clearable?: boolean
  defaultMonth?: Date
  startMonth?: Date
  endMonth?: Date
  captionLayout?: 'label' | 'dropdown' | 'dropdown-months' | 'dropdown-years'
}

type DatePickerSingleProps = DatePickerSharedProps & {
  mode?: 'single'
  value?: Date
  defaultValue?: Date
  onChange?: (value: Date | undefined) => void
}

type DatePickerRangeProps = DatePickerSharedProps & {
  mode: 'range'
  value?: DateRange
  defaultValue?: DateRange
  onChange?: (value: DateRange | undefined) => void
  min?: number
  max?: number
}

type DatePickerProps = DatePickerSingleProps | DatePickerRangeProps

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

function DatePicker(props: DatePickerProps) {
  const {
    className,
    calendarClassName,
    placeholder,
    disabled = false,
    disabledDates,
    clearable = true,
    defaultMonth,
    startMonth,
    endMonth,
    captionLayout = 'label',
  } = props
  const isRange = props.mode === 'range'
  const isControlled = Object.prototype.hasOwnProperty.call(props, 'value')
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
  const triggerText = isRange
    ? formatDateRangeValue(selectedRangeValue) || placeholder || '选择日期范围'
    : formatDateValue(selectedSingleValue) || placeholder || '选择日期'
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

      if (disabled) {
        return
      }

      if (isRange) {
        if (!isControlled) {
          setRangeValue(undefined)
        }

        props.onChange?.(undefined)
      } else {
        if (!isControlled) {
          setSingleValue(undefined)
        }

        props.onChange?.(undefined)
      }

      setOpen(false)
    },
    [disabled, isControlled, isRange, props],
  )

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <div className="relative w-full">
        <PopoverPrimitive.Trigger asChild>
          <button
            className={cn(
              formControlTriggerClasses,
              'justify-start py-1.5 text-left font-normal',
              !hasValue && 'text-muted-foreground',
              hasValue && clearable && 'pr-10',
              className,
            )}
            disabled={disabled}
            type="button"
          >
            <CalendarDays aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
            <span className="truncate">{triggerText}</span>
          </button>
        </PopoverPrimitive.Trigger>
        {hasValue && clearable ? (
          <button
            aria-label="清空日期"
            className="absolute top-1/2 right-3 inline-flex size-4 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            disabled={disabled}
            onClick={handleClear}
            type="button"
          >
            <X className="size-3.5" />
          </button>
        ) : null}
      </div>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          align="start"
          className="z-50 w-auto rounded-[var(--control-radius-default)] border bg-popover p-0 text-popover-foreground shadow-md outline-none"
          sideOffset={4}
        >
          {isRange ? (
            <Calendar
              captionLayout={captionLayout}
              className={calendarClassName}
              defaultMonth={calendarDefaultMonth}
              disabled={disabledDates}
              mode="range"
              numberOfMonths={2}
              endMonth={endMonth}
              selected={selectedRangeValue}
              startMonth={startMonth}
              onSelect={handleRangeSelect}
            />
          ) : (
            <Calendar
              captionLayout={captionLayout}
              className={calendarClassName}
              defaultMonth={calendarDefaultMonth}
              disabled={disabledDates}
              endMonth={endMonth}
              mode="single"
              selected={selectedSingleValue}
              startMonth={startMonth}
              onSelect={handleSingleSelect}
            />
          )}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

export { DatePicker, formatDateRangeValue, formatDateValue }
export type { DatePickerProps, DatePickerRangeProps, DatePickerSingleProps }
