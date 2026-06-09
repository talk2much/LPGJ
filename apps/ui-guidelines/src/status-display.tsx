import { Badge } from '@lpgj/lp-design'

import { type StatusTone } from './guidelines-data'

const toneStyles: Record<
  StatusTone,
  {
    backgroundColor: string
    borderColor: string
    color: string
  }
> = {
  processing: {
    backgroundColor: 'var(--state-processing-soft, #E7F2FD)',
    borderColor: 'var(--state-processing-soft, #E7F2FD)',
    color: 'var(--state-processing, #137FEC)',
  },
  success: {
    backgroundColor: 'var(--state-success-soft, #E7F8F2)',
    borderColor: 'var(--state-success-soft, #E7F8F2)',
    color: 'var(--state-success, #0DB777)',
  },
  warning: {
    backgroundColor: 'var(--state-warning-soft, #FFF4E6)',
    borderColor: 'var(--state-warning-soft, #FFF4E6)',
    color: 'var(--state-warning, #FFA50C)',
  },
  risk: {
    backgroundColor: 'var(--state-risk-soft, #FEE7EA)',
    borderColor: 'var(--state-risk-soft, #FEE7EA)',
    color: 'var(--state-risk, #F94F62)',
  },
  neutral: {
    backgroundColor: 'var(--muted, #F8FAFC)',
    borderColor: 'var(--border, #E2E8F0)',
    color: 'var(--muted-foreground, #64748B)',
  },
}

function inferStatusTone(label: string): StatusTone {
  if (/高风险|拒绝|超时|冻结|异常/.test(label)) {
    return 'risk'
  }

  if (/已完成|已同步|成功|已购|可下载|通过/.test(label)) {
    return 'success'
  }

  if (/待审核|待确认|待处理|待上传|待支付/.test(label)) {
    return 'warning'
  }

  if (/处理中|修图中|进行中|审核中|返修/.test(label)) {
    return 'processing'
  }

  return 'neutral'
}

export function StatusBadge({ label }: { label: string }) {
  const tone = inferStatusTone(label)

  return (
    <Badge className="border font-medium" style={toneStyles[tone]} variant="outline">
      {label}
    </Badge>
  )
}
