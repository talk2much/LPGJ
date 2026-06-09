import * as React from 'react'

import { Button } from '../base/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../base/dialog'
import { useI18n } from '../i18n'

type AuditDecision = {
  /** 决策值。 */
  value: string
  /** 决策展示文案。 */
  label: string
  /** 决策补充说明。 */
  description?: React.ReactNode
}

type AuditDecisionDialogProps = {
  /** 弹窗是否打开。 */
  open: boolean
  /** 弹窗打开状态变化回调。 */
  onOpenChange: (open: boolean) => void
  /** 弹窗标题。 */
  title: string
  /** 审核对象摘要。 */
  subject: React.ReactNode
  /** 决策选项。 */
  decisions: AuditDecision[]
  /** 当前选中决策。 */
  selectedDecision?: string
  /** 决策变化回调。 */
  onDecisionChange: (value: string) => void
  /** 原因输入值。 */
  reason?: string
  /** 原因输入变化回调。 */
  onReasonChange?: (value: string) => void
  /** 是否要求填写原因。 */
  reasonRequired?: boolean
  /** 提交按钮文案。 */
  submitLabel?: string
  /** 提交审核决策回调。 */
  onSubmit: () => void
  /** 是否正在提交。 */
  submitting?: boolean
  /** 错误提示。 */
  error?: React.ReactNode
}

/** 用于商户、专家、提现和风控审核场景提交通过或拒绝决策的弹窗。 */
function AuditDecisionDialog(props: AuditDecisionDialogProps) {
  const { t } = useI18n()
  const {
    decisions,
    error,
    onDecisionChange,
    onOpenChange,
    onReasonChange,
    onSubmit,
    open,
    reason = '',
    reasonRequired = false,
    selectedDecision,
    subject,
    submitLabel = t('audit.submit'),
    submitting = false,
    title,
  } = props
  const isSubmitDisabled =
    submitting || !selectedDecision || (reasonRequired && reason.trim().length === 0)

  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{subject}</DialogDescription>
        </DialogHeader>
        <fieldset className="space-y-2">
          <legend className="text-sm font-medium">{t('audit.decisionLegend')}</legend>
          {decisions.map((decision) => (
            <label className="flex gap-2 rounded-md border p-3" key={decision.value}>
              <input
                checked={selectedDecision === decision.value}
                name="audit-decision"
                onChange={() => onDecisionChange(decision.value)}
                type="radio"
                value={decision.value}
              />
              <span>
                <span className="block text-sm font-medium">{decision.label}</span>
                {decision.description ? (
                  <span className="text-sm text-muted-foreground">{decision.description}</span>
                ) : null}
              </span>
            </label>
          ))}
        </fieldset>
        {onReasonChange ? (
          <label className="block space-y-2 text-sm font-medium">
            <span>{reasonRequired ? t('audit.rejectReason') : t('audit.note')}</span>
            <textarea
              className="min-h-24 w-full rounded-md border bg-background p-3 text-sm"
              onChange={(event) => onReasonChange(event.target.value)}
              value={reason}
            />
          </label>
        ) : null}
        {error ? (
          <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</div>
        ) : null}
        <DialogFooter>
          <Button disabled={submitting} onClick={() => onOpenChange(false)} variant="outline">
            {t('common.cancel')}
          </Button>
          <Button
            disabled={isSubmitDisabled}
            loading={submitting}
            loadingText={t('audit.submitting')}
            onClick={onSubmit}
          >
            {submitLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export { AuditDecisionDialog }
export type { AuditDecision, AuditDecisionDialogProps }
