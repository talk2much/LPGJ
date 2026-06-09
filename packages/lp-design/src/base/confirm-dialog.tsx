import * as React from 'react'

import { useI18n } from '../i18n'
import { Button } from './button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './dialog'

type ConfirmDialogProps = {
  /** 弹窗是否打开。 */
  open: boolean
  /** 弹窗打开状态变化回调。 */
  onOpenChange: (open: boolean) => void
  /** 确认弹窗标题。 */
  title: string
  /** 确认弹窗说明。 */
  description?: React.ReactNode
  /** 确认按钮文案。 */
  confirmLabel: string
  /** 取消按钮文案。 */
  cancelLabel?: string
  /** 确认操作回调。 */
  onConfirm: () => void
  /** 确认操作视觉语义。 */
  variant?: 'default' | 'destructive'
  /** 是否正在提交确认操作。 */
  isSubmitting?: boolean
  /** 确认按钮禁用原因。 */
  disabledReason?: string
  /** 提交失败或业务校验错误。 */
  error?: React.ReactNode
}

/** 用于冻结、下线、强制完成等高风险操作二次确认的弹窗组件。 */
function ConfirmDialog({
  cancelLabel,
  confirmLabel,
  description,
  disabledReason,
  error,
  isSubmitting = false,
  onConfirm,
  onOpenChange,
  open,
  title,
  variant = 'default',
}: ConfirmDialogProps) {
  const { t } = useI18n()
  const disabledReasonId = React.useId()
  const isConfirmDisabled = isSubmitting || Boolean(disabledReason)
  const fallbackCancelLabel = cancelLabel ?? t('common.cancel')

  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description ? <DialogDescription>{description}</DialogDescription> : null}
        </DialogHeader>
        {disabledReason ? (
          <p className="text-sm text-muted-foreground" id={disabledReasonId}>
            {disabledReason}
          </p>
        ) : null}
        {error ? (
          <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</div>
        ) : null}
        <DialogFooter>
          <Button disabled={isSubmitting} onClick={() => onOpenChange(false)} variant="outline">
            {fallbackCancelLabel}
          </Button>
          <Button
            aria-describedby={disabledReason ? disabledReasonId : undefined}
            disabled={isConfirmDisabled}
            loading={isSubmitting}
            loadingText={t('common.processing')}
            onClick={onConfirm}
            variant={variant === 'destructive' ? 'destructive' : 'default'}
          >
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export { ConfirmDialog }
export type { ConfirmDialogProps }
