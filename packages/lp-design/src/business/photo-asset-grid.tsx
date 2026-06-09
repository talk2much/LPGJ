import * as React from 'react'

import { StatusBadge } from '../base/status-badge'
import { useI18n } from '../i18n'
import { cn } from '../lib/utils'

type PhotoAssetGridItem = {
  /** 照片资产唯一标识。 */
  id: string
  /** 缩略图地址。 */
  thumbnailSrc: string
  /** 缩略图替代说明。 */
  thumbnailAlt: string
  /** 资产类型文案。 */
  assetTypeLabel: string
  /** 处理状态文案。 */
  statusLabel: string
  /** 是否已选择。 */
  selected?: boolean
  /** 是否不可选择。 */
  disabled?: boolean
  /** 不可选择原因。 */
  disabledReason?: string
  /** 是否已加入相册。 */
  inAlbum?: boolean
  /** 是否标记为候选或星标。 */
  starred?: boolean
  /** 补充信息。 */
  meta?: React.ReactNode
}

type PhotoAssetGridProps = React.HTMLAttributes<HTMLDivElement> & {
  /** 照片资产列表。 */
  assets: PhotoAssetGridItem[]
  /** 是否正在加载。 */
  loading?: boolean
  /** 空态内容。 */
  emptyState?: React.ReactNode
  /** 错误态内容。 */
  errorState?: React.ReactNode
  /** 选择照片回调。 */
  onSelectPhoto?: (asset: PhotoAssetGridItem) => void
  /** 预览照片回调。 */
  onPreviewPhoto?: (asset: PhotoAssetGridItem) => void
}

/** 用于底片、标准精修和大师精修资产查看、选择和预览的照片资产网格。 */
function PhotoAssetGrid({
  assets,
  className,
  emptyState,
  errorState,
  loading = false,
  onPreviewPhoto,
  onSelectPhoto,
  ...props
}: PhotoAssetGridProps) {
  const { t } = useI18n()

  if (errorState) return <div className={className}>{errorState}</div>
  if (assets.length === 0 && emptyState) return <div className={className}>{emptyState}</div>

  return (
    <div
      aria-busy={loading || undefined}
      className={cn('grid gap-3 sm:grid-cols-2 lg:grid-cols-4', className)}
      {...props}
    >
      {assets.map((asset) => {
        const reasonId = `${asset.id}-disabled-reason`

        return (
          <figure className="overflow-hidden rounded-md border bg-background" key={asset.id}>
            <button
              className="block aspect-[4/3] w-full bg-muted"
              onClick={() => onPreviewPhoto?.(asset)}
              type="button"
            >
              <img
                alt={asset.thumbnailAlt}
                className="size-full object-cover"
                src={asset.thumbnailSrc}
              />
            </button>
            <figcaption className="space-y-2 p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium">{asset.assetTypeLabel}</span>
                <StatusBadge
                  label={asset.statusLabel}
                  tone={asset.disabled ? 'warning' : 'neutral'}
                />
              </div>
              <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                {asset.inAlbum ? <span>{t('photo.inAlbum')}</span> : null}
                {asset.starred ? <span>{t('photo.starred')}</span> : null}
                {asset.meta}
              </div>
              <button
                aria-describedby={asset.disabledReason ? reasonId : undefined}
                aria-pressed={asset.selected}
                className="w-full rounded-md border px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-60"
                disabled={asset.disabled}
                onClick={() => onSelectPhoto?.(asset)}
                type="button"
              >
                {asset.selected ? t('photo.selected') : t('photo.select')}
              </button>
              {asset.disabledReason ? (
                <p className="text-xs text-muted-foreground" id={reasonId}>
                  {asset.disabledReason}
                </p>
              ) : null}
            </figcaption>
          </figure>
        )
      })}
    </div>
  )
}

export { PhotoAssetGrid }
export type { PhotoAssetGridItem, PhotoAssetGridProps }
