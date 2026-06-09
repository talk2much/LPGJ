import * as React from 'react'

import { FixedActionBar } from '../base/fixed-action-bar'
import { useI18n } from '../i18n'

type QuotaActionBarProps = React.HTMLAttributes<HTMLDivElement> & {
  /** 当前已选择数量。 */
  selectedCount: number
  /** 需要选择数量。 */
  requiredCount: number
  /** 已上传完成数量。 */
  uploadedCount: number
  /** 上传总数。 */
  totalUploadCount: number
  /** 主按钮文案。 */
  actionLabel: string
  /** 主操作回调。 */
  onAction: () => void
  /** 禁用原因。 */
  disabledReason?: string
  /** 是否正在提交。 */
  submitting?: boolean
  /** 错误提示。 */
  error?: React.ReactNode
}

/** 用于展示底片候选配额、上传完成数和启动生产动作的固定操作栏。 */
function QuotaActionBar({
  actionLabel,
  disabledReason,
  error,
  onAction,
  requiredCount,
  selectedCount,
  submitting = false,
  totalUploadCount,
  uploadedCount,
  ...props
}: QuotaActionBarProps) {
  const { t } = useI18n()

  return (
    <FixedActionBar
      error={error}
      primaryAction={{
        disabled: Boolean(disabledReason),
        disabledReason,
        label: actionLabel,
        loading: submitting,
        onClick: onAction,
      }}
      summary={t('quota.summary', {
        requiredCount,
        selectedCount,
        totalUploadCount,
        uploadedCount,
      })}
      {...props}
    />
  )
}

export { QuotaActionBar }
export type { QuotaActionBarProps }
