import type { Meta, StoryObj } from '@storybook/react'

import { MetricStrip } from './metric-strip'

const meta = {
  title: 'Business/MetricStrip',
  component: MetricStrip,
  parameters: {
    docs: {
      description: {
        component: '高密度经营指标条，用于概览、运营大盘、财务大盘和经营分析页面。',
      },
    },
  },
  args: {
    metrics: [
      { id: 'orders', label: '今日新增订单', value: '128', unit: '单', trend: '较昨日 +12%' },
      { id: 'gmv', label: '成交金额', value: '¥86,420', trend: '支付转化率 38.2%' },
      { id: 'retouch', label: '待精修', value: '21', unit: '组', trend: '大师精修排队中 6 组' },
      { id: 'risk', label: '风险预警', value: '3', unit: '条', trend: '全部需今日复核' },
    ],
  },
} satisfies Meta<typeof MetricStrip>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const ClickableMetrics: Story = {
  args: {
    metrics: [
      {
        id: 'album',
        label: '相册访问',
        value: '4,812',
        trend: '点击查看访问明细',
        onClick: () => undefined,
      },
      {
        id: 'favorite',
        label: '收藏照片',
        value: '936',
        trend: '点击查看收藏热力',
        onClick: () => undefined,
      },
      {
        id: 'upsell',
        label: '二销加购',
        value: '¥18,600',
        trend: '点击进入二销漏斗',
        onClick: () => undefined,
      },
      {
        id: 'refund',
        label: '退款申请',
        value: '5',
        trend: '点击进入售后列表',
        onClick: () => undefined,
      },
    ],
  },
}

export const Loading: Story = {
  args: {
    loading: true,
  },
}

export const Error: Story = {
  args: {
    error: '经营指标同步失败，请稍后重试。',
  },
}
