import type { Meta, StoryObj } from '@storybook/react'

import { Button } from '../base/button'
import { FixedActionBar } from '../base/fixed-action-bar'
import { AlbumSummaryPanel } from '../business/album-summary-panel'
import { PipelineProgress } from '../business/pipeline-progress'
import { DetailWorkspaceTemplate } from './detail-workspace-template'

const meta = {
  title: 'Templates/DetailWorkspaceTemplate',
  component: DetailWorkspaceTemplate,
  parameters: {
    docs: {
      description: {
        component: '详情工作区模板，组织面包屑、摘要、分区、主内容、右侧上下文和固定操作区。',
      },
    },
  },
  args: {
    actionBar: (
      <FixedActionBar
        className="static shadow-none"
        primaryAction={{ label: '保存更改', onClick: () => undefined }}
        secondaryActions={[{ label: '取消', onClick: () => undefined }]}
        summary="当前订单有 2 项未保存调整"
      />
    ),
    aside: (
      <AlbumSummaryPanel
        meta="有效期至 2026-07-09"
        stats={[
          { id: 'views', label: '访问', value: '1,248' },
          { id: 'favorites', label: '收藏', value: '312' },
        ]}
        statusLabel="已发布"
        title="精选相册"
      />
    ),
    breadcrumb: '订单 / LP20260609001',
    content: (
      <PipelineProgress
        nodes={[
          { id: 'upload', label: '底片上传', meta: '120 / 120 已完成', statusLabel: '完成' },
          {
            id: 'standard',
            label: '标准精修',
            meta: '预计明日 18:00 完成',
            statusLabel: '进行中',
            tone: 'info',
          },
          {
            id: 'delivery',
            label: '客户交付',
            meta: '等待上游完成',
            statusLabel: '待处理',
            tone: 'warning',
          },
        ]}
        title="生产进度"
      />
    ),
    sections: (
      <div className="flex flex-wrap gap-2 text-sm">
        {['概览', '照片资产', '生产记录', '财务记录'].map((item) => (
          <Button key={item} size="sm" variant={item === '概览' ? 'secondary' : 'ghost'}>
            {item}
          </Button>
        ))}
      </div>
    ),
    summary: (
      <div className="grid gap-3 sm:grid-cols-3">
        <div>
          <div className="text-xs text-muted-foreground">客户</div>
          <div className="font-medium">林小姐</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground">套餐</div>
          <div className="font-medium">三亚婚纱旅拍 A 套餐</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground">订单金额</div>
          <div className="font-medium">¥6,880</div>
        </div>
      </div>
    ),
    title: '订单详情 LP20260609001',
  },
} satisfies Meta<typeof DetailWorkspaceTemplate>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const ErrorState: Story = {
  args: {
    errorState: (
      <div className="rounded-md border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
        订单详情加载失败，请返回列表后重试。
      </div>
    ),
  },
}
