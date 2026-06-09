import * as React from 'react'

import { cn } from '../lib/utils'

type EntityTableShellProps = React.HTMLAttributes<HTMLElement> & {
  /** 列表标题。 */
  title: string
  /** 列表说明。 */
  description?: React.ReactNode
  /** 筛选区域。 */
  filters?: React.ReactNode
  /** 批量操作区域。 */
  batchActions?: React.ReactNode
  /** 表格或列表内容。 */
  table: React.ReactNode
  /** 分页区域。 */
  pagination?: React.ReactNode
  /** 空态内容。 */
  emptyState?: React.ReactNode
  /** 错误态内容。 */
  errorState?: React.ReactNode
  /** 是否展示空态。 */
  isEmpty?: boolean
  /** 是否正在加载。 */
  loading?: boolean
}

/** 用于商户、专家、订单、任务、财务和风控列表页的实体表格外壳。 */
function EntityTableShell({
  batchActions,
  className,
  description,
  emptyState,
  errorState,
  filters,
  isEmpty = false,
  loading = false,
  pagination,
  table,
  title,
  ...props
}: EntityTableShellProps) {
  return (
    <section
      aria-busy={loading || undefined}
      aria-label={title}
      className={cn('space-y-3', className)}
      {...props}
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-foreground">{title}</h2>
          {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
        </div>
        {batchActions ? <div className="flex flex-wrap gap-2">{batchActions}</div> : null}
      </div>
      {filters ? <div>{filters}</div> : null}
      <div className="rounded-md border bg-background">
        {errorState ?? (isEmpty ? emptyState : table)}
      </div>
      {pagination ? <div className="flex justify-end">{pagination}</div> : null}
    </section>
  )
}

export { EntityTableShell }
export type { EntityTableShellProps }
