import * as React from 'react'

import { Button } from '../base/button'
import { useI18n } from '../i18n'
import { cn } from '../lib/utils'

type UploadDropzoneItem = {
  /** 上传项唯一标识。 */
  id: string
  /** 文件名称。 */
  name: string
  /** 上传状态文案。 */
  statusLabel: string
  /** 上传进度百分比。 */
  progress?: number
  /** 上传失败原因。 */
  error?: React.ReactNode
}

type UploadDropzoneProps = React.HTMLAttributes<HTMLDivElement> & {
  /** 上传队列。 */
  items?: UploadDropzoneItem[]
  /** 选择文件按钮文案。 */
  browseLabel?: string
  /** 是否禁用上传入口。 */
  disabled?: boolean
  /** 禁用原因。 */
  disabledReason?: string
  /** 是否处于拖拽态。 */
  dragging?: boolean
  /** 是否正在上传。 */
  uploading?: boolean
  /** 选择文件回调。 */
  onBrowse?: () => void
  /** 重试上传项回调。 */
  onRetryItem?: (item: UploadDropzoneItem) => void
  /** 移除上传项回调。 */
  onRemoveItem?: (item: UploadDropzoneItem) => void
}

/** 用于商家底片批量上传入口、上传队列和失败重试摘要的组件。 */
function UploadDropzone(props: UploadDropzoneProps) {
  const { t } = useI18n()
  const {
    browseLabel = t('upload.browse'),
    className,
    disabled = false,
    disabledReason,
    dragging = false,
    items = [],
    onBrowse,
    onRemoveItem,
    onRetryItem,
    uploading = false,
    ...restProps
  } = props
  const isBrowseDisabled = disabled || uploading || Boolean(disabledReason)

  return (
    <div
      aria-busy={uploading || undefined}
      aria-label={t('upload.region')}
      className={cn(
        'space-y-3 rounded-md border border-dashed bg-background p-4',
        dragging && 'border-primary bg-primary/5',
        className,
      )}
      role="region"
      {...restProps}
    >
      <div className="space-y-2 text-center">
        <p className="text-sm font-medium text-foreground">{t('upload.prompt')}</p>
        {disabledReason ? <p className="text-sm text-muted-foreground">{disabledReason}</p> : null}
        <Button
          disabled={isBrowseDisabled}
          loading={uploading}
          onClick={onBrowse}
          variant="outline"
        >
          {browseLabel}
        </Button>
      </div>
      {items.length > 0 ? (
        <ul className="space-y-2">
          {items.map((item) => (
            <li className="rounded-md border p-3" key={item.id}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.statusLabel}</p>
                  {item.error ? <p className="text-xs text-destructive">{item.error}</p> : null}
                </div>
                <div className="flex shrink-0 gap-2">
                  {item.error && onRetryItem ? (
                    <Button onClick={() => onRetryItem(item)} size="sm" variant="outline">
                      {t('common.retry')}
                    </Button>
                  ) : null}
                  {onRemoveItem ? (
                    <Button onClick={() => onRemoveItem(item)} size="sm" variant="ghost">
                      {t('upload.remove')}
                    </Button>
                  ) : null}
                </div>
              </div>
              {typeof item.progress === 'number' ? (
                <div className="mt-2 h-2 rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

export { UploadDropzone }
export type { UploadDropzoneItem, UploadDropzoneProps }
