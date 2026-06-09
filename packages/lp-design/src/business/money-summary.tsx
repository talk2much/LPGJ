import * as React from 'react'

import { Button } from '../base/button'
import { cn } from '../lib/utils'

type MoneySummaryAmount = {
  /** 金额项标识。 */
  id: string
  /** 金额项名称。 */
  label: string
  /** 金额展示值。 */
  value: React.ReactNode
  /** 金额状态或原因。 */
  note?: React.ReactNode
}

type MoneySummaryProps = React.HTMLAttributes<HTMLElement> & {
  /** 财务摘要标题。 */
  title: string
  /** 金额项列表。 */
  amounts: MoneySummaryAmount[]
  /** 主操作文案。 */
  actionLabel?: string
  /** 主操作回调。 */
  onAction?: () => void
  /** 操作禁用原因。 */
  disabledReason?: React.ReactNode
  /** 是否正在加载。 */
  loading?: boolean
}

/** 用于商家结算和平台财务场景展示余额、冻结和待结算金额的摘要组件。 */
function MoneySummary({
  actionLabel,
  amounts,
  className,
  disabledReason,
  loading = false,
  onAction,
  title,
  ...props
}: MoneySummaryProps) {
  return (
    <section
      aria-busy={loading || undefined}
      className={cn('rounded-md border bg-background p-4', className)}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h2 className="text-base font-semibold">{title}</h2>
        {actionLabel && onAction ? (
          <Button disabled={Boolean(disabledReason)} onClick={onAction} variant="outline">
            {actionLabel}
          </Button>
        ) : null}
      </div>
      <dl className="mt-4 grid gap-3 sm:grid-cols-3">
        {amounts.map((amount) => (
          <div className="rounded-md bg-muted/30 p-3" key={amount.id}>
            <dt className="text-xs text-muted-foreground">{amount.label}</dt>
            <dd className="mt-1 text-xl font-semibold">{amount.value}</dd>
            {amount.note ? (
              <p className="mt-1 text-xs text-muted-foreground">{amount.note}</p>
            ) : null}
          </div>
        ))}
      </dl>
      {disabledReason ? (
        <p className="mt-3 text-sm text-muted-foreground">{disabledReason}</p>
      ) : null}
    </section>
  )
}

export { MoneySummary }
export type { MoneySummaryAmount, MoneySummaryProps }
