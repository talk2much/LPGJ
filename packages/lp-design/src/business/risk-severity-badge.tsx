import * as React from 'react'

import { StatusBadge } from '../base/status-badge'
import { defaultMessages, useI18n } from '../i18n'

type RiskSeverity = 'low' | 'medium' | 'high' | 'critical'

type RiskSeverityBadgeProps = React.HTMLAttributes<HTMLDivElement> & {
  /** 风险等级。 */
  severity: RiskSeverity
  /** 风险责任方。 */
  owner?: string
  /** 处理时限。 */
  deadline?: string
}

const riskSeverityLabelKeys: Record<RiskSeverity, string> = {
  critical: 'risk.critical',
  high: 'risk.high',
  low: 'risk.low',
  medium: 'risk.medium',
}

const riskSeverityLabels: Record<RiskSeverity, string> = {
  critical: defaultMessages['zh-CN']['risk.critical'],
  high: defaultMessages['zh-CN']['risk.high'],
  low: defaultMessages['zh-CN']['risk.low'],
  medium: defaultMessages['zh-CN']['risk.medium'],
}

const riskSeverityTones: Record<RiskSeverity, 'neutral' | 'warning' | 'danger'> = {
  low: 'neutral',
  medium: 'warning',
  high: 'danger',
  critical: 'danger',
}

/** 用于风控中心、商户详情和财务审核中展示风险严重程度的标签。 */
function RiskSeverityBadge({ deadline, owner, severity, ...props }: RiskSeverityBadgeProps) {
  const { t } = useI18n()
  const description = [
    owner ? t('risk.owner', { owner }) : null,
    deadline ? t('risk.deadline', { deadline }) : null,
  ]
    .filter(Boolean)
    .join(t('risk.descriptionSeparator'))

  return (
    <StatusBadge
      description={description || undefined}
      label={t(riskSeverityLabelKeys[severity])}
      status={severity}
      tone={riskSeverityTones[severity]}
      {...props}
    />
  )
}

export { RiskSeverityBadge, riskSeverityLabelKeys, riskSeverityLabels }
export type { RiskSeverity, RiskSeverityBadgeProps }
