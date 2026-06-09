import type { Meta, StoryObj } from '@storybook/react'

import { Button } from '../base/button'
import { EmptyState } from '../base/empty-state'
import { ErrorState } from '../base/error-state'
import { Input } from '../base/input'
import { StatusBadge, type StatusBadgeTone } from '../base/status-badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../base/table'
import { EntityTableShell } from './entity-table-shell'

function DemoTable() {
  const rows: Array<{
    amount: string
    customer: string
    order: string
    status: string
    tone: StatusBadgeTone
  }> = [
    {
      amount: '¥3,980',
      customer: '林小姐',
      order: 'LP20260609001',
      status: '待排期',
      tone: 'warning',
    },
    {
      amount: '¥6,880',
      customer: '陈先生',
      order: 'LP20260609002',
      status: '精修中',
      tone: 'info',
    },
    {
      amount: '¥4,280',
      customer: '王小姐',
      order: 'LP20260609003',
      status: '待交付',
      tone: 'success',
    },
  ]

  return (
    <Table aria-label="订单列表">
      <TableHeader>
        <TableRow>
          <TableHead>订单</TableHead>
          <TableHead>客户</TableHead>
          <TableHead>状态</TableHead>
          <TableHead className="text-right">金额</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.order}>
            <TableCell className="font-medium">{row.order}</TableCell>
            <TableCell className="text-muted-foreground">{row.customer}</TableCell>
            <TableCell>
              <StatusBadge label={row.status} status={row.status} tone={row.tone} />
            </TableCell>
            <TableCell className="text-right">{row.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

const meta = {
  title: 'Business/EntityTableShell',
  component: EntityTableShell,
  parameters: {
    docs: {
      description: {
        component:
          '实体列表外壳，负责标题、筛选、批量操作、列表内容、空态、错误态和分页布局。列表内容建议组合 Table 组件，业务列、查询和分页状态由调用方注入。',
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
