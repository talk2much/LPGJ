import * as React from 'react'

import { Label, cn } from '@lpgj/lp-design'

type FieldShellProps = {
  children: React.ReactNode
  description?: React.ReactNode
  descriptionId?: string
  error?: React.ReactNode
  errorId?: string
  htmlFor?: string
  label: React.ReactNode
  required?: boolean
  unit?: React.ReactNode
}

function FieldShell({
  children,
  description,
  descriptionId,
  error,
  errorId,
  htmlFor,
  label,
  required = false,
  unit,
}: FieldShellProps) {
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <Label htmlFor={htmlFor}>{label}</Label>
        {required ? (
          <span className="rounded-sm bg-destructive/10 px-1.5 py-0.5 text-xs text-destructive">
            必填
          </span>
        ) : null}
        {unit ? <span className="text-xs text-muted-foreground">{unit}</span> : null}
      </div>
      {children}
      {description ? (
        <p className="text-sm text-muted-foreground" id={descriptionId}>
          {description}
        </p>
      ) : null}
      {error ? (
        <p className={cn('text-sm text-destructive')} id={errorId} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export { FieldShell }
export type { FieldShellProps }
