import * as React from 'react'

import { StatusBadge } from '../base/status-badge'
import { cn } from '../lib/utils'

type AlbumSummaryStat = {
  /** 统计项标识。 */
  id: string
  /** 统计项名称。 */
  label: string
  /** 统计项数值。 */
  value: React.ReactNode
}

type AlbumSummaryPanelProps = React.HTMLAttributes<HTMLElement> & {
  /** 相册名称。 */
  title: string
  /** 相册状态文案。 */
  statusLabel: string
  /** 相册有效期或补充说明。 */
  meta?: React.ReactNode
  /** 相册统计项。 */
  stats?: AlbumSummaryStat[]
  /** 操作入口。 */
  actions?: React.ReactNode
  /** 是否正在加载。 */
  loading?: boolean
}

/** 用于订单和相册上下文中展示相册生命周期、资产规模和经营摘要的面板。 */
function AlbumSummaryPanel({
  actions,
  className,
  loading = false,
  meta,
  stats = [],
  statusLabel,
  title,
  ...props
}: AlbumSummaryPanelProps) {
  return (
    <section
      aria-busy={loading || undefined}
      className={cn('rounded-md border bg-background p-4', className)}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <h2 className="text-base font-semibold">{title}</h2>
          {meta ? <p className="text-sm text-muted-foreground">{meta}</p> : null}
        </div>
        <StatusBadge label={statusLabel} tone="info" />
      </div>
      {stats.length > 0 ? (
        <dl className="mt-4 grid gap-3 sm:grid-cols-4">
          {stats.map((stat) => (
            <div className="rounded-md bg-muted/30 p-3" key={stat.id}>
              <dt className="text-xs text-muted-foreground">{stat.label}</dt>
              <dd className="mt-1 text-lg font-semibold">{stat.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {actions ? <div className="mt-4 flex flex-wrap gap-2">{actions}</div> : null}
    </section>
  )
}

export { AlbumSummaryPanel }
export type { AlbumSummaryPanelProps, AlbumSummaryStat }
