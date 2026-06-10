import * as React from 'react'

import { EmptyState } from '../base/empty-state'
import { ErrorState } from '../base/error-state'
import { cn } from '../lib/utils'

type ChartFrameProps = React.HTMLAttributes<HTMLElement> & {
  /** 图表标题。 */
  title: string
  /** 指标口径、图表用途或交互说明。 */
  description?: React.ReactNode
  /** 当前图表对应的时间范围。 */
  timeRange?: React.ReactNode
  /** 图例、筛选或导出等操作区域。 */
  actions?: React.ReactNode
  /** 是否正在加载图表数据。 */
  loading?: boolean
  /** 是否没有可展示数据。 */
  empty?: boolean
  /** 图表加载或渲染失败说明。 */
  error?: React.ReactNode
  /** 是否数据不足以形成趋势或对比。 */
  insufficientData?: boolean
  /** 自定义空态。 */
  emptyState?: React.ReactNode
  /** 图表内容。 */
  children?: React.ReactNode
}

/** 承载图表标题、口径说明、时间范围、操作区和状态的通用图表容器。 */
function ChartFrame({
  actions,
  children,
  className,
  description,
  empty = false,
  emptyState,
  error,
  insufficientData = false,
  loading = false,
  timeRange,
  title,
  ...props
}: ChartFrameProps) {
  const descriptionId = React.useId()
  const hasDescription = Boolean(description)

  return (
    <section
      aria-busy={loading || undefined}
      aria-describedby={hasDescription ? descriptionId : undefined}
      aria-label={title}
      className={cn('rounded-md border bg-background p-4', className)}
      role="group"
      {...props}
    >
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <h2 className="text-base font-semibold text-foreground">{title}</h2>
          {description ? (
            <p className="text-sm leading-6 text-muted-foreground" id={descriptionId}>
              {description}
            </p>
          ) : null}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {timeRange ? (
            <span className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">
              {timeRange}
            </span>
          ) : null}
          {actions}
        </div>
      </header>
      <div className="mt-4">
        {loading ? (
          <div className="flex h-48 items-center justify-center rounded-md bg-muted/30 text-sm text-muted-foreground">
            图表加载中
          </div>
        ) : error ? (
          <ErrorState reason={error} title="图表加载失败" />
        ) : insufficientData ? (
          <div className="flex h-48 items-center justify-center rounded-md border border-dashed bg-muted/20 px-4 text-center text-sm text-muted-foreground">
            当前数据不足以形成趋势或对比
          </div>
        ) : empty ? (
          (emptyState ?? (
            <EmptyState compact description="调整时间范围或筛选条件后重试。" title="暂无图表数据" />
          ))
        ) : (
          children
        )}
      </div>
    </section>
  )
}

export { ChartFrame }
export type { ChartFrameProps }
