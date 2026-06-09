import * as React from 'react'

import { cn } from '../lib/utils'
import { Badge } from './badge'

type StatusBadgeTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info'

type StatusBadgeProps = React.HTMLAttributes<HTMLDivElement> & {
  /** 状态编码，用于页面侧保留业务状态标识。 */
  status?: string
  /** 状态展示文案。 */
  label: string
  /** 状态视觉语义。 */
  tone?: StatusBadgeTone
  /** 状态补充说明。 */
  description?: string
}

const statusBadgeToneClasses: Record<StatusBadgeTone, string> = {
  neutral: 'border-border bg-muted text-muted-foreground',
  success: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  warning: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  danger: 'border-destructive/30 bg-destructive/10 text-destructive',
  info: 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300',
}

/** 用于订单、生产、售后、审核和风险状态展示的紧凑状态标签。 */
function StatusBadge({
  className,
  description,
  label,
  status,
  tone = 'neutral',
  ...props
}: StatusBadgeProps) {
  const descriptionId = React.useId()

  return (
    <>
      <Badge
        aria-describedby={description ? descriptionId : undefined}
        className={cn(statusBadgeToneClasses[tone], className)}
        data-status={status}
        variant="outline"
        {...props}
      >
        {label}
      </Badge>
      {description ? (
        <span className="sr-only" id={descriptionId}>
          {description}
        </span>
      ) : null}
    </>
  )
}

export { StatusBadge, statusBadgeToneClasses }
export type { StatusBadgeProps, StatusBadgeTone }
