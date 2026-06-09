import type { Meta, StoryObj } from '@storybook/react'

import { EmptyState } from '../base/empty-state'
import { ErrorState } from '../base/error-state'
import { PhotoAssetGrid } from './photo-asset-grid'

const photoSvg = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480">
  <defs>
    <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
      <stop stop-color="#f97316"/>
      <stop offset="1" stop-color="#0f766e"/>
    </linearGradient>
  </defs>
  <rect width="640" height="480" fill="url(#g)"/>
  <circle cx="492" cy="116" r="54" fill="#fff7ed" opacity=".82"/>
  <path d="M0 390 160 230l92 92 92-114 296 236v36H0z" fill="#0f172a" opacity=".45"/>
</svg>
`)

const thumbnailSrc = `data:image/svg+xml,${photoSvg}`

const meta = {
  title: 'Business/PhotoAssetGrid',
  component: PhotoAssetGrid,
  parameters: {
    docs: {
      description: {
        component: '照片资产网格，用于底片、标准精修和大师精修资产查看、选择和预览。',
      },
    },
  },
  args: {
    assets: [
      {
        id: 'raw-1',
        assetTypeLabel: '底片',
        inAlbum: true,
        meta: 'RAW-001',
        selected: true,
        starred: true,
        statusLabel: '已入册',
        thumbnailAlt: '海边旅拍底片 001',
        thumbnailSrc,
      },
      {
        id: 'raw-2',
        assetTypeLabel: '标准精修',
        meta: 'STD-018',
        statusLabel: '精修中',
        thumbnailAlt: '海边旅拍标准精修 018',
        thumbnailSrc,
      },
      {
        id: 'raw-3',
        assetTypeLabel: '大师精修',
        disabled: true,
        disabledReason: '套餐候选数量已达上限',
        meta: 'MST-009',
        statusLabel: '不可选',
        thumbnailAlt: '海边旅拍大师精修 009',
        thumbnailSrc,
      },
      {
        id: 'raw-4',
        assetTypeLabel: '底片',
        meta: 'RAW-024',
        statusLabel: '待选择',
        thumbnailAlt: '海边旅拍底片 024',
        thumbnailSrc,
      },
    ],
    onPreviewPhoto: () => undefined,
    onSelectPhoto: () => undefined,
  },
} satisfies Meta<typeof PhotoAssetGrid>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Empty: Story = {
  args: {
    assets: [],
    emptyState: (
      <EmptyState description="上传底片后，系统会在这里展示可选择的资产。" title="暂无照片资产" />
    ),
  },
}

export const Error: Story = {
  args: {
    errorState: (
      <ErrorState
        onRetry={() => undefined}
        reason="照片资产同步失败，请稍后重试。"
        title="资产加载失败"
      />
    ),
  },
}

export const Loading: Story = {
  args: {
    loading: true,
  },
}
