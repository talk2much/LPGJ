import type { Meta, StoryObj } from '@storybook/react'

import { Button } from '../base/button'
import { EmptyState } from '../base/empty-state'
import { ErrorState } from '../base/error-state'
import { Input } from '../base/input'
import { EntityTableShell } from './entity-table-shell'

function DemoTable() {
  return (
    <table className="w-full text-sm">
      <thead className="bg-muted/40 text-left text-muted-foreground">
        <tr>
          <th className="px-4 py-3 font-medium">订单</th>
          <th className="px-4 py-3 font-medium">客户</th>
          <th className="px-4 py-3 font-medium">状态</th>
          <th className="px-4 py-3 text-right font-medium">金额</th>
        </tr>
      </thead>
      <tbody className="divide-y">
        {[
          ['LP20260609001', '林小姐', '待排期', '¥3,980'],
          ['LP20260609002', '陈先生', '精修中', '¥6,880'],
          ['LP20260609003', '王小姐', '待交付', '¥4,280'],
        ].map(([order, customer, status, amount]) => (
          <tr key={order}>
            <td className="px-4 py-3 font-medium">{order}</td>
            <td className="px-4 py-3 text-muted-foreground">{customer}</td>
            <td className="px-4 py-3">{status}</td>
            <td className="px-4 py-3 text-right">{amount}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

const meta = {
  title: 'Business/EntityTableShell',
  component: EntityTableShell,
  parameters: {
    docs: {
      description: {
        component: '实体列表外壳，负责标题、筛选、批量操作、列表内容、空态、错误态和分页布局。',
      },
    },
  },
  args: {
    title: '订单列表',
    description: '展示商家后台可处理的订单，不定义业务列和远程查询逻辑。',
    filters: (
      <div className="grid gap-2 sm:grid-cols-3">
        <Input aria-label="搜索订单" placeholder="搜索订单号或客户" />
        <Input aria-label="订单状态" placeholder="订单状态" />
        <Button variant="outline">筛选</Button>
      </div>
    ),
    batchActions: (
      <>
        <Button size="sm" variant="outline">
          批量导出
        </Button>
        <Button size="sm">新建订单</Button>
      </>
    ),
    table: <DemoTable />,
    pagination: <span className="text-sm text-muted-foreground">1-3 / 128</span>,
  },
} satisfies Meta<typeof EntityTableShell>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Empty: Story = {
  args: {
    isEmpty: true,
    emptyState: (
      <EmptyState
        compact
        actionLabel="新建订单"
        description="当前筛选条件下没有订单，可以调整筛选或创建新订单。"
        onAction={() => undefined}
        title="暂无订单"
      />
    ),
  },
}

export const Error: Story = {
  args: {
    errorState: (
      <ErrorState
        inline
        onRetry={() => undefined}
        reason="订单列表加载失败，请检查网络后重试。"
        title="加载失败"
      />
    ),
  },
}

export const Loading: Story = {
  args: {
    loading: true,
  },
}
