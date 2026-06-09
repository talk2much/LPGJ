import * as React from 'react'

import { useI18n } from '../i18n'
import { cn } from '../lib/utils'

type AnalyticsPageTemplateProps = React.HTMLAttributes<HTMLDivElement> & {
  /** 页面标题。 */
  title: string
  /** 页面说明。 */
  description?: React.ReactNode
  /** 指标区域。 */
  metrics?: React.ReactNode
  /** 筛选区域。 */
  filters?: React.ReactNode
  /** 图表区域。 */
  charts: React.ReactNode
  /** 明细区域。 */
  details?: React.ReactNode
  /** 洞察区域。 */
  insights?: React.ReactNode
  /** 空态内容。 */
  emptyState?: React.ReactNode
  /** 是否为空数据。 */
  isEmpty?: boolean
}

/** 用于经营分析、运营大盘、风控分析和财务大盘组织指标、图表和洞察的模板。 */
function AnalyticsPageTemplate({
  charts,
  className,
  description,
  details,
  emptyState,
  filters,
  insights,
  isEmpty = false,
  metrics,
  title,
  ...props
}: AnalyticsPageTemplateProps) {
  const { t } = useI18n()

  return (
    <div className={cn('space-y-4', className)} {...props}>
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-normal">{title}</h1>
        {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
      </header>
      {filters ? <div>{filters}</div> : null}
      {metrics ? <div>{metrics}</div> : null}
      <section aria-label={t('analytics.charts')} className="rounded-md border bg-background p-4">
        {isEmpty && emptyState ? emptyState : charts}
      </section>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_22rem]">
        {details ? (
          <section className="rounded-md border bg-background p-4">{details}</section>
        ) : null}
        {insights ? (
          <aside className="rounded-md border bg-background p-4">{insights}</aside>
        ) : null}
      </div>
    </div>
  )
}

export { AnalyticsPageTemplate }
export type { AnalyticsPageTemplateProps }
