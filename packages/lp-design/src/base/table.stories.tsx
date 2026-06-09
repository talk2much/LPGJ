import type { Meta, StoryObj } from '@storybook/react'

import { Button } from './button'
import { StatusBadge } from './status-badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './table'

function DenseOrderTable() {
  return (
    <Table aria-label="订单生产列表">
      <TableHeader>
        <TableRow>
          <TableHead>订单</TableHead>
          <TableHead>客户</TableHead>
          <TableHead>状态</TableHead>
          <TableHead>负责人</TableHead>
          <TableHead className="text-right">金额</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {[
          {
            amount: '¥6,880',
            customer: '林小姐',
            owner: '三亚门店',
            order: 'LP20260609001',
            status: <StatusBadge label="精修中" status="retouching" tone="info" />,
          },
          {
            amount: '¥3,980',
            customer: '陈先生',
            owner: '丽江门店',
            order: 'LP20260609002',
            status: <StatusBadge label="待分流" status="pending-routing" tone="warning" />,
          },
          {
            amount: '¥8,280',
            customer: '王小姐',
            owner: '大理门店',
            order: 'LP20260609003',
            status: <StatusBadge label="已交付" status="delivered" tone="success" />,
          },
        ].map((row) => (
          <TableRow key={row.order}>
            <TableCell className="font-medium">{row.order}</TableCell>
            <TableCell>{row.customer}</TableCell>
            <TableCell>{row.status}</TableCell>
            <TableCell>{row.owner}</TableCell>
            <TableCell className="text-right">{row.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

function InteractiveTable() {
  return (
    <Table aria-label="可操作商户列表">
      <TableHeader>
        <TableRow>
          <TableHead>商户</TableHead>
          <TableHead>状态</TableHead>
          <TableHead>最近订单</TableHead>
          <TableHead className="text-right">操作</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-medium">星海旅拍</TableCell>
          <TableCell>
            <StatusBadge label="合作中" status="active" tone="success" />
          </TableCell>
          <TableCell>36 单</TableCell>
          <TableCell className="text-right">
            <Button size="sm" variant="outline">
              查看
            </Button>
          </TableCell>
        </TableRow>
        <TableRow aria-disabled="true" className="opacity-60">
          <TableCell className="font-medium">山屿影像</TableCell>
          <TableCell>
            <StatusBadge label="冻结中" status="frozen" tone="danger" />
          </TableCell>
          <TableCell>0 单</TableCell>
          <TableCell className="text-right">
            <Button disabled size="sm" variant="outline">
              查看
            </Button>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}

const meta = {
  title: 'Components/Table',
  component: Table,
  parameters: {
    docs: {
      description: {
        component: [
          'Table 是后台高密度结构化数据的基础表格组件，提供横向滚动容器、表头、行和单元格的稳定视觉语义。',
          '',
          '使用场景：订单中心、商户管理、专家管理、财务审核、风控列表等需要扫描和比较的数据列表。',
          '',
          '复用边界：Table 只负责语义结构和密度样式；筛选、分页、空态、错误态和批量操作应交给 EntityTableShell 或页面组合。',
          '',
          '状态口径：默认态展示完整数据；可通过行级 className 和 aria-disabled 表达禁用行；空态和错误态不由 Table 内置。',
          '',
          '不内置业务规则：不请求列表 API、不定义列模型、不处理权限、不持久化排序或筛选条件。',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof Table>

export default meta

type Story = StoryObj<typeof meta>

export const Dense: Story = {
  render: () => <DenseOrderTable />,
}

export const WithRowActions: Story = {
  render: () => <InteractiveTable />,
}

export const EmptyStructure: Story = {
  render: () => (
    <Table aria-label="空结构表格">
      <TableHeader>
        <TableRow>
          <TableHead>字段</TableHead>
          <TableHead>说明</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody />
    </Table>
  ),
}
