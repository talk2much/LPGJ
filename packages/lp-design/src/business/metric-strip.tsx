import * as React from 'react'

import { useI18n } from '../i18n'
import { cn } from '../lib/utils'

type MetricStripItem = {
  /** 指标唯一标识。 */
  id: string
  /** 指标名称。 */
  label: string
  /** 指标数值。 */
  value: React.ReactNode
  /** 指标单位。 */
  unit?: string
  /** 趋势或对比说明。 */
  trend?: React.ReactNode
  /** 点击指标回调。 */
  onClick?: () => void
}

type MetricStripProps = React.HTMLAttributes<HTMLElement> & {
  /** 指标列表。 */
  metrics: MetricStripItem[]
  /** 指标区可访问名称。 */
  label?: string
  /** 是否正在加载指标。 */
  loading?: boolean
  /** 指标加载失败说明。 */
  error?: React.ReactNode
}

/** 用于概览、运营大盘、财务和经营分析页面展示关键指标的组件。 */
function MetricStrip(props: MetricStripProps) {
  const { t } = useI18n()
  const {
    className,
    error,
    label = t('metricStrip.label'),
    loading = false,
    metrics,
    ...restProps
  } = props

  return (
    <section
      aria-busy={loading || undefined}
      aria-label={label}
      className={cn('grid gap-3 sm:grid-cols-2 xl:grid-cols-4', className)}
      {...restProps}
    >
      {error ? (
        <div className="rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
          {error}
        </div>
      ) : null}
      {metrics.map((metric) => {
        const content = (
          <>
            <div className="text-sm text-muted-foreground">{metric.label}</div>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-2xl font-semibold text-foreground">{metric.value}</span>
              {metric.unit ? (
                <span className="text-sm text-muted-foreground">{metric.unit}</span>
              ) : null}
            </div>
            {metric.trend ? (
              <div className="mt-2 text-xs text-muted-foreground">{metric.trend}</div>
            ) : null}
          </>
        )

        return metric.onClick ? (
          <button
            className="rounded-md border bg-background p-4 text-left transition-colors hover:bg-muted/40"
            key={metric.id}
            onClick={metric.onClick}
            type="button"
          >
            {content}
          </button>
        ) : (
          <div className="rounded-md border bg-background p-4" key={metric.id}>
            {content}
          </div>
        )
      })}
    </section>
  )
}

export { MetricStrip }
export type { MetricStripItem, MetricStripProps }
