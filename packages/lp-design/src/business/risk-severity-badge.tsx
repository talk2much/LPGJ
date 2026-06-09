import * as React from 'react'

import { StatusBadge } from '../base/status-badge'

type RiskSeverity = 'low' | 'medium' | 'high' | 'critical'

type RiskSeverityBadgeProps = React.HTMLAttributes<HTMLDivElement> & {
  /** 风险等级。 */
  severity: RiskSeverity
  /** 风险责任方。 */
  owner?: string
  /** 处理时限。 */
  deadline?: string
}

const riskSeverityLabels: Record<RiskSeverity, string> = {
  low: '低风险',
  medium: '中风险',
  high: '高风险',
  critical: '严重风险',
}

const riskSeverityTones: Record<RiskSeverity, 'neutral' | 'warning' | 'danger'> = {
  low: 'neutral',
  medium: 'warning',
  high: 'danger',
  critical: 'danger',
}

/** 用于风控中心、商户详情和财务审核中展示风险严重程度的标签。 */
function RiskSeverityBadge({ deadline, owner, severity, ...props }: RiskSeverityBadgeProps) {
  const description = [owner ? `责任方：${owner}` : null, deadline ? `处理时限：${deadline}` : null]
    .filter(Boolean)
    .join('，')

  return (
    <StatusBadge
      description={description || undefined}
      label={riskSeverityLabels[severity]}
      status={severity}
      tone={riskSeverityTones[severity]}
      {...props}
    />
  )
}

export { RiskSeverityBadge, riskSeverityLabels }
export type { RiskSeverity, RiskSeverityBadgeProps }
