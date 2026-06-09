import type { Meta, StoryObj } from '@storybook/react'

import { Button } from '../base/button'
import { PipelineProgress } from './pipeline-progress'

const meta = {
  title: 'Business/PipelineProgress',
  component: PipelineProgress,
  parameters: {
    docs: {
      description: {
        component: '生产管线进度组件，用于展示标准精修和大师精修节点、异常和历史入口。',
      },
    },
  },
  args: {
    historyAction: (
      <Button size="sm" variant="outline">
        查看历史
      </Button>
    ),
    nodes: [
      {
        id: 'upload',
        label: '底片上传',
        meta: '120 / 120 已完成',
        statusLabel: '完成',
        tone: 'neutral',
      },
      {
        id: 'standard',
        label: '标准精修',
        meta: '预计 2026-06-10 18:00 完成',
        statusLabel: '进行中',
        tone: 'info',
      },
      {
        id: 'master',
        label: '大师精修',
        meta: '等待候选确认',
        statusLabel: '待启动',
        tone: 'warning',
      },
    ],
    title: '订单生产进度',
  },
} satisfies Meta<typeof PipelineProgress>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const WithException: Story = {
  args: {
    nodes: [
      {
        id: 'upload',
        label: '底片上传',
        meta: '120 / 120 已完成',
        statusLabel: '完成',
        tone: 'neutral',
      },
      {
        id: 'standard',
        exceptionReason: '精修工单超过预计完成时间 3 小时',
        label: '标准精修',
        meta: '原预计 2026-06-10 18:00 完成',
        statusLabel: '异常',
        tone: 'danger',
      },
      {
        id: 'delivery',
        label: '交付确认',
        meta: '等待上游完成',
        statusLabel: '阻塞',
        tone: 'warning',
      },
    ],
  },
}

export const Loading: Story = {
  args: {
    loading: true,
  },
}
