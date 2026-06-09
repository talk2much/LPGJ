import * as React from 'react'

import { CalendarDays, X } from 'lucide-react'

import { cn } from '../lib/utils'
import { formControlTriggerClasses } from './form-control'
import { PopoverTrigger } from './popover'

type DatePickerTriggerProps = {
  /** 触发器按钮的自定义 className。 */
  className?: string
  /** 触发器中展示的日期文案。 */
  triggerText: string
  /** 当前是否已经选择日期。 */
  hasValue: boolean
  /** 是否展示清空按钮。 */
  clearable: boolean
  /** 是否禁用日期选择器。 */
  disabled: boolean
  /** 是否只读展示日期值。 */
  readOnly: boolean
  /** 点击清空按钮时触发。 */
  onClear: (event: React.MouseEvent<HTMLButtonElement>) => void
  /** 清空按钮可访问名称。 */
  clearLabel: string
}

/** DatePicker 内部使用的触发器和清空按钮组合。 */
function DatePickerTrigger({
  className,
  clearable,
  disabled,
  hasValue,
  onClear,
  readOnly,
  triggerText,
  clearLabel,
}: DatePickerTriggerProps) {
  const isNonInteractive = disabled || readOnly

  return (
    <div className="relative w-full">
      <PopoverTrigger asChild>
        <button
          className={cn(
            formControlTriggerClasses,
            'justify-start py-1.5 text-left font-normal',
            !hasValue && 'text-muted-foreground',
            isNonInteractive && '[&_svg]:text-[color:var(--text-disabled)]',
            hasValue && clearable && 'pr-10',
            className,
          )}
          aria-readonly={readOnly || undefined}
          data-readonly={readOnly ? 'true' : undefined}
          disabled={isNonInteractive}
          type="button"
        >
          <CalendarDays aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
          <span className="truncate">{triggerText}</span>
        </button>
      </PopoverTrigger>
      {hasValue && clearable ? (
        <button
          aria-label={clearLabel}
          className="absolute top-1/2 right-3 inline-flex size-4 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          disabled={isNonInteractive}
          onClick={onClear}
          type="button"
        >
          <X className="size-3.5" />
        </button>
      ) : null}
    </div>
  )
}

export { DatePickerTrigger }
export type { DatePickerTriggerProps }
