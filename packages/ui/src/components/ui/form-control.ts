export const formControlBaseClasses =
  'flex w-full rounded-[var(--control-radius-default)] border border-input bg-background text-[length:var(--control-font-size-default)] text-foreground shadow-none transition-[background-color,border-color,color,box-shadow] duration-150 ease-out placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 read-only:cursor-default read-only:bg-muted/40 aria-invalid:border-destructive aria-invalid:ring-destructive/20'

export const formControlInlineClasses = `${formControlBaseClasses} h-[var(--control-height-default)] px-3`

export const formControlMultilineClasses = `${formControlBaseClasses} min-h-24 px-3 py-2 leading-6`

export const formControlTriggerClasses = `${formControlInlineClasses} items-center justify-between gap-2 py-2 text-left data-[placeholder]:text-muted-foreground [&>span]:line-clamp-1`
