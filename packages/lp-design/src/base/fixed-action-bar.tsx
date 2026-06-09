import * as React from 'react'

import { useI18n } from '../i18n'
import { cn } from '../lib/utils'
import { Button, type ButtonProps } from './button'

type FixedActionBarAction = {
  /** 操作稳定标识，用于同名操作列表。 */
  id?: string
  /** 操作文案。 */
  label: string
  /** 点击操作回调。 */
  onClick: () => void
  /** 是否禁用操作。 */
  disabled?: boolean
  /** 禁用时向辅助技术说明的原因。 */
  disabledReason?: string
  /** 是否展示提交中状态。 */
  loading?: boolean
  /** 按钮视觉语义。 */
  variant?: ButtonProps['variant']
}

type FixedActionBarProps = React.HTMLAttributes<HTMLDivElement> & {
  /** 左侧摘要信息。 */
  summary?: React.ReactNode
  /** 主操作配置。 */
  primaryAction: FixedActionBarAction
  /** 次要操作列表。 */
  secondaryActions?: FixedActionBarAction[]
  /** 当前操作区错误提示。 */
  error?: React.ReactNode
}

function ActionButton({
  action,
  primary = false,
}: {
  action: FixedActionBarAction
  primary?: boolean
}) {
  const descriptionId = React.useId()
  const { t } = useI18n()

  return (
    <>
      <Button
        aria-describedby={action.disabledReason ? descriptionId : undefined}
        disabled={action.disabled}
        loading={action.loading}
        loadingText={t('common.processing')}
        onClick={action.onClick}
        size={primary ? 'default' : 'sm'}
        variant={action.variant ?? (primary ? 'default' : 'outline')}
      >
        {action.label}
      </Button>
      {action.disabledReason ? (
        <span className="sr-only" id={descriptionId}>
          {action.disabledReason}
        </span>
      ) : null}
    </>
  )
}

/** 用于保存栏、批量操作栏和配额操作栏的页面底部固定操作区。 */
function FixedActionBar({
  className,
  error,
  primaryAction,
  secondaryActions = [],
  summary,
  ...props
}: FixedActionBarProps) {
  return (
    <div
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 px-4 py-3 shadow-lg backdrop-blur',
        className,
      )}
      {...props}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 space-y-1">
          {summary ? <div className="text-sm font-medium text-foreground">{summary}</div> : null}
          {error ? <div className="text-sm text-destructive">{error}</div> : null}
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {secondaryActions.map((action, index) => (
            <ActionButton action={action} key={action.id ?? `${action.label}-${index}`} />
          ))}
          <ActionButton action={primaryAction} primary />
        </div>
      </div>
    </div>
  )
}

export { FixedActionBar }
export type { FixedActionBarAction, FixedActionBarProps }
