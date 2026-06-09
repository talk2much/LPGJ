import type { Meta, StoryObj } from '@storybook/react'

import { Button } from '../base/button'
import { AlbumSummaryPanel } from './album-summary-panel'

const meta = {
  title: 'Business/AlbumSummaryPanel',
  component: AlbumSummaryPanel,
  parameters: {
    docs: {
      description: {
        component: '相册生命周期和经营摘要面板，用于订单详情和相册详情上下文。',
      },
    },
  },
  args: {
    actions: (
      <>
        <Button size="sm">打开相册</Button>
        <Button size="sm" variant="outline">
          查看经营分析
        </Button>
      </>
    ),
    meta: '有效期至 2026-07-09，客户最近访问于 10 分钟前',
    stats: [
      { id: 'photos', label: '入册照片', value: '86' },
      { id: 'views', label: '访问次数', value: '1,248' },
      { id: 'favorites', label: '收藏', value: '312' },
      { id: 'upsell', label: '二销金额', value: '¥8,960' },
    ],
    statusLabel: '已发布',
    title: '三亚婚纱旅拍精选相册',
  },
} satisfies Meta<typeof AlbumSummaryPanel>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Loading: Story = {
  args: {
    loading: true,
  },
}

export const WithoutActions: Story = {
  args: {
    actions: undefined,
  },
}
