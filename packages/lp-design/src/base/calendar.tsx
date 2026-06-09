import * as React from 'react'
import { DayPicker, getDefaultClassNames } from 'react-day-picker'

import { ChevronLeft, ChevronRight } from 'lucide-react'

import { cn } from '../lib/utils'
import { buttonVariants } from './button'

type CalendarProps = React.ComponentProps<typeof DayPicker>

/** 基于 DayPicker 封装的旅拍管家日期日历组件。 */
function Calendar({
  className,
  classNames,
  components,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  const defaultClassNames = getDefaultClassNames()

  return (
    <DayPicker
      className={cn('p-3', className)}
      classNames={{
        ...defaultClassNames,
        root: cn('w-fit', defaultClassNames.root),
        months: cn('flex flex-col gap-4 sm:flex-row', defaultClassNames.months),
        month: cn('space-y-4', defaultClassNames.month),
        month_caption: cn(
          'relative flex items-center justify-center px-8 pt-1',
          defaultClassNames.month_caption,
        ),
        caption_label: cn('text-sm font-medium', defaultClassNames.caption_label),
        nav: cn('flex items-center gap-1', defaultClassNames.nav),
        button_previous: cn(
          buttonVariants({ variant: 'outline', size: 'icon' }),
          'absolute left-0 size-7 rounded-[var(--control-radius-sm)] bg-transparent p-0 opacity-80 hover:bg-accent hover:text-accent-foreground hover:opacity-100',
          defaultClassNames.button_previous,
        ),
        button_next: cn(
          buttonVariants({ variant: 'outline', size: 'icon' }),
          'absolute right-0 size-7 rounded-[var(--control-radius-sm)] bg-transparent p-0 opacity-80 hover:bg-accent hover:text-accent-foreground hover:opacity-100',
          defaultClassNames.button_next,
        ),
        chevron: cn('size-4', defaultClassNames.chevron),
        dropdowns: cn('flex items-center gap-2', defaultClassNames.dropdowns),
        dropdown_root: cn('relative', defaultClassNames.dropdown_root),
        dropdown: cn(
          'h-8 rounded-[var(--control-radius-sm)] border border-input bg-card px-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          defaultClassNames.dropdown,
        ),
        month_grid: cn('w-full border-collapse space-y-1', defaultClassNames.month_grid),
        weekdays: cn('flex', defaultClassNames.weekdays),
        weekday: cn('w-9 text-[11px] font-medium text-muted-foreground', defaultClassNames.weekday),
        week: cn('mt-2 flex w-full', defaultClassNames.week),
        day: cn('h-9 w-9 p-0 text-center text-sm', defaultClassNames.day),
        day_button: cn(
          'size-9 rounded-[var(--control-radius-sm)] bg-transparent p-0 font-normal transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          defaultClassNames.day_button,
        ),
        selected: cn(
          '[&>button]:bg-primary [&>button]:text-primary-foreground [&>button:hover]:bg-primary [&>button:hover]:text-primary-foreground [&>button:focus]:bg-primary [&>button:focus]:text-primary-foreground',
          defaultClassNames.selected,
        ),
        today: cn('font-semibold text-primary', defaultClassNames.today),
        outside: cn('text-muted-foreground opacity-50', defaultClassNames.outside),
        disabled: cn('text-muted-foreground opacity-40', defaultClassNames.disabled),
        hidden: cn('invisible', defaultClassNames.hidden),
        range_start: cn(
          'rounded-l-[var(--control-radius-sm)] rounded-r-none bg-accent [&>button]:rounded-l-[var(--control-radius-sm)] [&>button]:rounded-r-none [&>button]:bg-primary [&>button]:text-primary-foreground',
          defaultClassNames.range_start,
        ),
        range_end: cn(
          'rounded-r-[var(--control-radius-sm)] rounded-l-none bg-accent [&>button]:rounded-r-[var(--control-radius-sm)] [&>button]:rounded-l-none [&>button]:bg-primary [&>button]:text-primary-foreground',
          defaultClassNames.range_end,
        ),
        range_middle: cn(
          'rounded-none bg-accent text-accent-foreground [&>button]:rounded-none [&>button]:bg-transparent [&>button]:text-foreground',
          defaultClassNames.range_middle,
        ),
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation = 'right', className: chevronClassName, ...chevronProps }) =>
          orientation === 'left' ? (
            <ChevronLeft className={cn('size-4', chevronClassName)} {...chevronProps} />
          ) : (
            <ChevronRight className={cn('size-4', chevronClassName)} {...chevronProps} />
          ),
        ...components,
      }}
      showOutsideDays={showOutsideDays}
      {...props}
    />
  )
}

export { Calendar }
export type { CalendarProps }
