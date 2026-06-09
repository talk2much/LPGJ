import type { Meta, StoryObj } from '@storybook/react'

import { FunnelInsight } from './funnel-insight'

const meta = {
  title: 'Business/FunnelInsight',
  component: FunnelInsight,
  parameters: {
    docs: {
      description: {
        component: '经营漏斗洞察组件，用于展示二销路径、转化率、流失原因和建议动作。',
      },
    },
  },
  args: {
    steps: [
      { id: 'visit', label: '访问相册', rate: '100%', value: '4,812' },
      { id: 'favorite', label: '收藏照片', rate: '42.6%', value: '2,050' },
      { id: 'cart', label: '加入购物车', rate: '18.4%', value: '886' },
    ],
    suggestions: ['收藏后 24 小时内发送加购提醒。', '对高收藏低加购相册补充限时套餐。'],
    title: '相册二销漏斗',
  },
} satisfies Meta<typeof FunnelInsight>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const WithDropoffReasons: Story = {
  args: {
    steps: [
      { id: 'visit', label: '访问相册', rate: '100%', value: '4,812' },
      {
        id: 'favorite',
        dropoffReason: '首次访问后收藏率低于近 7 日均值',
        label: '收藏照片',
        rate: '31.2%',
        value: '1,502',
      },
      {
        id: 'pay',
        dropoffReason: '支付页退出集中在套餐说明区',
        label: '完成支付',
        rate: '7.8%',
        value: '375',
      },
    ],
  },
}

export const Loading: Story = {
  args: {
    loading: true,
  },
}
