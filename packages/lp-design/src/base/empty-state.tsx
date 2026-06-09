import * as React from 'react'

import { cn } from '../lib/utils'
import { Button } from './button'

type EmptyStateProps = React.HTMLAttributes<HTMLDivElement> & {
  /** 空态标题。 */
  title: string
  /** 空态补充说明。 */
  description?: React.ReactNode
  /** 下一步动作按钮文案。 */
  actionLabel?: string
  /** 下一步动作回调。 */
  onAction?: () => void
  /** 空态插画或图标内容。 */
  illustration?: React.ReactNode
  /** 是否使用紧凑布局。 */
  compact?: boolean
}

/** 用于列表、网格和面板中展示暂无数据及下一步动作的空态组件。 */
function EmptyState({
  actionLabel,
  className,
  compact = false,
  description,
  illustration,
  onAction,
  title,
  ...props
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-md border border-dashed bg-muted/20 text-center',
        compact ? 'gap-2 px-4 py-6' : 'gap-3 px-6 py-10',
        className,
      )}
      {...props}
    >
      {illustration ? <div className="text-muted-foreground">{illustration}</div> : null}
      <div className="space-y-1">
        <h2 className={cn('font-semibold text-foreground', compact ? 'text-sm' : 'text-base')}>
          {title}
        </h2>
        {description ? (
          <p className="mx-auto max-w-md text-sm leading-6 text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {actionLabel && onAction ? (
        <Button onClick={onAction} size={compact ? 'sm' : 'default'} variant="outline">
          {actionLabel}
        </Button>
      ) : null}
    </div>
  )
}

export { EmptyState }
export type { EmptyStateProps }
