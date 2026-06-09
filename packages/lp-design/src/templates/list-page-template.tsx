import * as React from 'react'

import { cn } from '../lib/utils'

type ListPageTemplateProps = React.HTMLAttributes<HTMLDivElement> & {
  /** 页面标题。 */
  title: string
  /** 页面辅助说明。 */
  description?: React.ReactNode
  /** 标题区右侧操作。 */
  actions?: React.ReactNode
  /** 筛选区内容。 */
  filters?: React.ReactNode
  /** 表格上方工具条。 */
  toolbar?: React.ReactNode
  /** 主列表或表格内容。 */
  content: React.ReactNode
  /** 分页区域。 */
  pagination?: React.ReactNode
  /** 空态内容。 */
  emptyState?: React.ReactNode
  /** 是否展示空态。 */
  isEmpty?: boolean
}

/** 用于商户、专家、订单、任务、财务和风控列表页的通用页面模板。 */
function ListPageTemplate({
  actions,
  className,
  content,
  description,
  emptyState,
  filters,
  isEmpty = false,
  pagination,
  title,
  toolbar,
  ...props
}: ListPageTemplateProps) {
  return (
    <div className={cn('space-y-4', className)} {...props}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-1">
          <h1 className="text-2xl font-semibold tracking-normal text-foreground">{title}</h1>
          {description ? (
            <p className="text-sm leading-6 text-muted-foreground">{description}</p>
          ) : null}
        </div>
        {actions ? (
          <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>
        ) : null}
      </div>
      {filters ? <div>{filters}</div> : null}
      {toolbar ? <div className="rounded-md border bg-background p-3">{toolbar}</div> : null}
      <div className="rounded-md border bg-background">
        {isEmpty && emptyState ? emptyState : content}
      </div>
      {pagination ? <div className="flex justify-end">{pagination}</div> : null}
    </div>
  )
}

export { ListPageTemplate }
export type { ListPageTemplateProps }
