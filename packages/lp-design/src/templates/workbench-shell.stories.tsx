import type { Meta, StoryObj } from '@storybook/react'

import { Button } from '../base/button'
import { MetricStrip } from '../business/metric-strip'
import { WorkbenchShell } from './workbench-shell'

const sidebar = (
  <div className="space-y-4 p-4">
    <div className="text-sm font-semibold">旅拍管家</div>
    <nav className="space-y-1 text-sm">
      {['工作台', '订单管理', '相册运营', '财务结算', '系统设置'].map((item) => (
        <a className="block rounded-md px-3 py-2 hover:bg-muted" href="#" key={item}>
          {item}
        </a>
      ))}
    </nav>
  </div>
)

const header = (
  <div className="flex items-center justify-between gap-3">
    <div>
      <div className="text-sm font-medium">海屿旅拍商家后台</div>
      <div className="text-xs text-muted-foreground">今日待处理 18 项</div>
    </div>
    <Button size="sm">新建订单</Button>
  </div>
)

const meta = {
  title: 'Templates/WorkbenchShell',
  component: WorkbenchShell,
  parameters: {
    docs: {
      description: {
        component: 'PC 工作台骨架模板，统一侧边栏、顶部栏、面包屑、反馈区和主内容布局。',
      },
    },
  },
  args: {
    breadcrumb: '工作台 / 经营概览',
    children: (
      <div className="space-y-4">
        <MetricStrip
          metrics={[
            { id: 'orders', label: '今日订单', value: '128', trend: '+12%' },
            { id: 'photos', label: '待选底片', value: '420', trend: '6 个订单' },
            { id: 'income', label: '待结算', value: '¥32,160', trend: 'T+1' },
            { id: 'risk', label: '风险预警', value: '3', trend: '需复核' },
          ]}
        />
        <div className="rounded-md border bg-background p-4">
          <h2 className="text-base font-semibold">待办队列</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            模板只承载页面框架，具体数据、权限和动作由业务页面注入。
          </p>
        </div>
      </div>
    ),
    className: 'min-h-[720px]',
    feedback: '系统已同步最新经营数据。',
    header,
    sidebar,
  },
} satisfies Meta<typeof WorkbenchShell>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}
