import * as React from 'react'

import { cn } from '../lib/utils'

type FunnelInsightStep = {
  /** 漏斗步骤标识。 */
  id: string
  /** 漏斗步骤名称。 */
  label: string
  /** 步骤数值。 */
  value: React.ReactNode
  /** 转化率说明。 */
  rate?: React.ReactNode
  /** 流失原因。 */
  dropoffReason?: React.ReactNode
  /** 点击步骤回调。 */
  onClick?: () => void
}

type FunnelInsightProps = React.HTMLAttributes<HTMLElement> & {
  /** 漏斗标题。 */
  title: string
  /** 漏斗步骤。 */
  steps: FunnelInsightStep[]
  /** 建议动作列表。 */
  suggestions?: React.ReactNode[]
  /** 是否正在加载。 */
  loading?: boolean
}

/** 用于展示二销漏斗层级、流失原因和建议动作的经营洞察组件。 */
function FunnelInsight({
  className,
  loading = false,
  steps,
  suggestions = [],
  title,
  ...props
}: FunnelInsightProps) {
  return (
    <section
      aria-busy={loading || undefined}
      className={cn('rounded-md border bg-background p-4', className)}
      {...props}
    >
      <h2 className="text-base font-semibold">{title}</h2>
      <ol className="mt-4 grid gap-3 sm:grid-cols-3">
        {steps.map((step) => {
          const content = (
            <>
              <span className="text-sm text-muted-foreground">{step.label}</span>
              <strong className="mt-1 block text-xl">{step.value}</strong>
              {step.rate ? (
                <span className="text-xs text-muted-foreground">{step.rate}</span>
              ) : null}
              {step.dropoffReason ? (
                <span className="mt-2 block text-xs text-destructive">{step.dropoffReason}</span>
              ) : null}
            </>
          )

          return (
            <li key={step.id}>
              {step.onClick ? (
                <button
                  className="w-full rounded-md border p-3 text-left"
                  onClick={step.onClick}
                  type="button"
                >
                  {content}
                </button>
              ) : (
                <div className="rounded-md border p-3">{content}</div>
              )}
            </li>
          )
        })}
      </ol>
      {suggestions.length > 0 ? (
        <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {suggestions.map((suggestion, index) => (
            <li key={index}>{suggestion}</li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}

export { FunnelInsight }
export type { FunnelInsightProps, FunnelInsightStep }
