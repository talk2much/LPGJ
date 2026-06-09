import type { Meta, StoryObj } from '@storybook/react'

import { Button } from '../base/button'
import { EmptyState } from '../base/empty-state'
import { FilterBar } from '../base/filter-bar'
import { Input } from '../base/input'
import { EntityTableShell } from '../business/entity-table-shell'
import { ListPageTemplate } from './list-page-template'

function OrderRows() {
  return (
    <table className="w-full text-sm">
      <thead className="bg-muted/40 text-left text-muted-foreground">
        <tr>
          <th className="px-4 py-3 font-medium">订单</th>
          <th className="px-4 py-3 font-medium">客户</th>
          <th className="px-4 py-3 font-medium">状态</th>
          <th className="px-4 py-3 text-right font-medium">操作</th>
        </tr>
      </thead>
      <tbody className="divide-y">
        {['LP20260609001', 'LP20260609002', 'LP20260609003'].map((order, index) => (
          <tr key={order}>
            <td className="px-4 py-3 font-medium">{order}</td>
            <td className="px-4 py-3 text-muted-foreground">
              {['林小姐', '陈先生', '王小姐'][index]}
            </td>
            <td className="px-4 py-3">{['待排期', '精修中', '待交付'][index]}</td>
            <td className="px-4 py-3 text-right">
              <Button size="sm" variant="ghost">
                查看
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

const meta = {
  title: 'Templates/ListPageTemplate',
  component: ListPageTemplate,
  parameters: {
    docs: {
      description: {
        component: '列表页模板，统一页面标题、筛选、工具条、主体列表和分页结构。',
      },
    },
  },
  args: {
    actions: <Button>新建订单</Button>,
    content: <EntityTableShell table={<OrderRows />} title="订单" />,
    description: '用于订单、商户、专家、任务、财务和风控等实体列表页。',
    filters: (
      <FilterBar
        activeFilters="已筛选：状态为精修中，拍摄城市为三亚"
        fields={
          <>
            <Input aria-label="搜索关键词" placeholder="搜索订单号或客户" />
            <Input aria-label="订单状态" placeholder="订单状态" />
            <Input aria-label="拍摄城市" placeholder="拍摄城市" />
          </>
        }
        onReset={() => undefined}
      />
    ),
    pagination: <span className="text-sm text-muted-foreground">1-3 / 128</span>,
    title: '订单管理',
    toolbar: (
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm text-muted-foreground">已选 0 项</span>
        <Button size="sm" variant="outline">
          导出当前结果
        </Button>
      </div>
    ),
  },
} satisfies Meta<typeof ListPageTemplate>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Empty: Story = {
  args: {
    emptyState: (
      <EmptyState
        actionLabel="新建订单"
        description="当前筛选条件下没有订单，可以调整筛选条件或新建订单。"
        onAction={() => undefined}
        title="暂无订单"
      />
    ),
    isEmpty: true,
  },
}
