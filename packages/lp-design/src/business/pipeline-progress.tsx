import * as React from 'react'

import { StatusBadge, type StatusBadgeTone } from '../base/status-badge'
import { cn } from '../lib/utils'

type PipelineProgressNode = {
  /** 节点唯一标识。 */
  id: string
  /** 节点名称。 */
  label: string
  /** 节点状态文案。 */
  statusLabel: string
  /** 节点视觉语义。 */
  tone?: StatusBadgeTone
  /** 预计完成时间或补充说明。 */
  meta?: React.ReactNode
  /** 异常原因。 */
  exceptionReason?: React.ReactNode
}

type PipelineProgressProps = React.HTMLAttributes<HTMLElement> & {
  /** 管线标题。 */
  title: string
  /** 管线节点列表。 */
  nodes: PipelineProgressNode[]
  /** 历史入口。 */
  historyAction?: React.ReactNode
  /** 是否正在加载。 */
  loading?: boolean
}

/** 用于展示标准精修和大师精修生产管线节点、异常和历史入口的组件。 */
function PipelineProgress({
  className,
  historyAction,
  loading = false,
  nodes,
  title,
  ...props
}: PipelineProgressProps) {
  return (
    <section
      aria-busy={loading || undefined}
      className={cn('rounded-md border bg-background p-4', className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold">{title}</h2>
        {historyAction}
      </div>
      <ol className="mt-4 space-y-3">
        {nodes.map((node) => (
          <li className="rounded-md border p-3" key={node.id}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-medium">{node.label}</span>
              <StatusBadge label={node.statusLabel} tone={node.tone} />
            </div>
            {node.meta ? <p className="mt-1 text-sm text-muted-foreground">{node.meta}</p> : null}
            {node.exceptionReason ? (
              <p className="mt-1 text-sm text-destructive">{node.exceptionReason}</p>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  )
}

export { PipelineProgress }
export type { PipelineProgressNode, PipelineProgressProps }
