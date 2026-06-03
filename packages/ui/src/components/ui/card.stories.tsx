import type { Meta, StoryObj } from '@storybook/react'

import { Button } from './button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './card'

const meta = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    docs: {
      description: {
        component: '基础信息容器，适合承载指标块、订单摘要和配置分组。',
      },
    },
  },
} satisfies Meta<typeof Card>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {
  render: () => (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>今日新增订单</CardTitle>
        <CardDescription>截止 18:00，含待确认与待排期订单</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-semibold">128</div>
      </CardContent>
      <CardFooter className="justify-between text-sm text-muted-foreground">
        <span>较昨日 +12%</span>
        <Button size="sm" variant="outline">
          查看详情
        </Button>
      </CardFooter>
    </Card>
  ),
}

export const MetricGrid: Story = {
  render: () => (
    <div className="grid gap-4 md:grid-cols-3">
      {[
        ['待初修', '56', '2 小时内需处理 18 单'],
        ['待精修', '21', '大师精修排队中 6 单'],
        ['退款预警', '3', '全部需要今天复核'],
      ].map(([title, value, description]) => (
        <Card key={title}>
          <CardHeader>
            <CardDescription>{title}</CardDescription>
            <CardTitle>{value}</CardTitle>
          </CardHeader>
          <CardContent className="pt-0 text-sm text-muted-foreground">{description}</CardContent>
        </Card>
      ))}
    </div>
  ),
}
