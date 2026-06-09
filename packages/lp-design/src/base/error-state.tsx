import * as React from 'react'

import { cn } from '../lib/utils'
import { Button } from './button'

type ErrorStateProps = React.HTMLAttributes<HTMLDivElement> & {
  /** 错误标题。 */
  title: string
  /** 错误原因或面向用户的失败说明。 */
  reason?: React.ReactNode
  /** 重试按钮文案。 */
  retryLabel?: string
  /** 重试回调。 */
  onRetry?: () => void
  /** 是否使用行内紧凑样式。 */
  inline?: boolean
}

/** 用于页面、表格和上传摘要中展示失败原因与重试入口的错误态组件。 */
function ErrorState({
  className,
  inline = false,
  onRetry,
  reason,
  retryLabel = '重试',
  title,
  ...props
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        'rounded-md border border-destructive/30 bg-destructive/5 text-destructive',
        inline ? 'flex items-center justify-between gap-3 px-3 py-2' : 'space-y-3 p-4',
        className,
      )}
      role="alert"
      {...props}
    >
      <div className="space-y-1">
        <h2 className="text-sm font-semibold">{title}</h2>
        {reason ? <p className="text-sm leading-6 text-destructive/80">{reason}</p> : null}
      </div>
      {onRetry ? (
        <Button onClick={onRetry} size="sm" variant="outline">
          {retryLabel}
        </Button>
      ) : null}
    </div>
  )
}

export { ErrorState }
export type { ErrorStateProps }
