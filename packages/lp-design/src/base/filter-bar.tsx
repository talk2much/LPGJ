import * as React from 'react'

import { useI18n } from '../i18n'
import { cn } from '../lib/utils'
import { Button } from './button'

type FilterBarProps = React.HTMLAttributes<HTMLElement> & {
  /** 筛选字段区域。 */
  fields: React.ReactNode
  /** 当前已生效筛选条件摘要。 */
  activeFilters?: React.ReactNode
  /** 右侧扩展操作区。 */
  actions?: React.ReactNode
  /** 清空筛选回调。 */
  onReset?: () => void
  /** 清空筛选按钮文案。 */
  resetLabel?: string
  /** 是否正在加载筛选结果。 */
  loading?: boolean
  /** 是否禁用筛选字段。 */
  disabled?: boolean
}

/** 用于列表页高密度筛选字段、已选条件和辅助操作编排的筛选工具条。 */
function FilterBar(props: FilterBarProps) {
  const { t } = useI18n()
  const {
    actions,
    activeFilters,
    'aria-label': ariaLabel = t('filterBar.label'),
    className,
    disabled = false,
    fields,
    loading = false,
    onReset,
    resetLabel = t('filterBar.reset'),
    ...restProps
  } = props

  return (
    <section
      aria-busy={loading || undefined}
      aria-label={ariaLabel}
      className={cn('rounded-md border bg-background p-3', className)}
      role="search"
      {...restProps}
    >
      <fieldset className="min-w-0" disabled={disabled || loading}>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div className="grid min-w-0 flex-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">{fields}</div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {onReset ? (
              <Button onClick={onReset} size="sm" variant="ghost">
                {resetLabel}
              </Button>
            ) : null}
            {actions}
          </div>
        </div>
        {activeFilters ? (
          <div className="mt-3 border-t pt-3 text-sm text-muted-foreground">{activeFilters}</div>
        ) : null}
      </fieldset>
    </section>
  )
}

export { FilterBar }
export type { FilterBarProps }
