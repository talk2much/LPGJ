import type { Meta, StoryObj } from '@storybook/react'

import { EmptyState } from '../base/empty-state'
import { FilterBar } from '../base/filter-bar'
import { Input } from '../base/input'
import { FunnelInsight } from '../business/funnel-insight'
import { MetricStrip } from '../business/metric-strip'
import { AnalyticsPageTemplate } from './analytics-page-template'

function ChartPlaceholder() {
  return (
    <div className="grid h-72 place-items-center rounded-md bg-muted/30 text-sm text-muted-foreground">
      图表区域由业务页面注入真实图表组件
    </div>
  )
}

const meta = {
  title: 'Templates/AnalyticsPageTemplate',
  component: AnalyticsPageTemplate,
  parameters: {
    docs: {
      description: {
        component: '分析页模板，组织指标、筛选、图表、明细和洞察区域。',
      },
    },
  },
  args: {
    charts: <ChartPlaceholder />,
    description: '用于经营分析、运营大盘、风控分析和财务大盘。',
    details: (
      <div>
        <h2 className="text-base font-semibold">订单来源明细</h2>
        <p className="mt-2 text-sm text-muted-foreground">明细表格由页面注入，不由模板定义列。</p>
      </div>
    ),
    filters: (
      <FilterBar
        fields={
          <>
            <Input aria-label="日期范围" placeholder="近 30 天" />
            <Input aria-label="渠道" placeholder="全部渠道" />
            <Input aria-label="城市" placeholder="全部城市" />
          </>
        }
      />
    ),
    insights: (
      <FunnelInsight
        steps={[
          { id: 'visit', label: '访问相册', rate: '100%', value: '4,812' },
          { id: 'favorite', label: '收藏照片', rate: '42.6%', value: '2,050' },
          { id: 'pay', label: '完成支付', rate: '9.4%', value: '452' },
        ]}
        suggestions={['高收藏相册适合追加限时加购提醒。']}
        title="二销漏斗"
      />
    ),
    metrics: (
      <MetricStrip
        metrics={[
          { id: 'gmv', label: '成交金额', value: '¥186,420', trend: '+18.2%' },
          { id: 'orders', label: '支付订单', value: '452', trend: '+8.6%' },
          { id: 'conversion', label: '转化率', value: '9.4%', trend: '+1.2%' },
          { id: 'refund', label: '退款率', value: '1.8%', trend: '-0.4%' },
        ]}
      />
    ),
    title: '经营分析',
  },
} satisfies Meta<typeof AnalyticsPageTemplate>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Empty: Story = {
  args: {
    emptyState: (
      <EmptyState
        description="当前筛选范围暂无经营数据，可以扩大时间范围后重试。"
        title="暂无分析数据"
      />
    ),
    isEmpty: true,
  },
}
