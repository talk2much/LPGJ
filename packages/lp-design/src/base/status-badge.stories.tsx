import type { Meta, StoryObj } from '@storybook/react'

import { StatusBadge, type StatusBadgeTone } from './status-badge'

const toneExamples: Array<{
  description: string
  label: string
  status: string
  tone: StatusBadgeTone
}> = [
  {
    description: '默认状态，用于未开始、普通记录或无需强调的业务状态。',
    label: '待处理',
    status: 'pending',
    tone: 'neutral',
  },
  {
    description: '成功状态，用于已完成、已通过、合作中等正向状态。',
    label: '已完成',
    status: 'completed',
    tone: 'success',
  },
  {
    description: '提醒状态，用于待审核、待分流、候选不足等需要关注的状态。',
    label: '待审核',
    status: 'reviewing',
    tone: 'warning',
  },
  {
    description: '危险状态，用于失败、冻结、拒绝、严重风险等状态。',
    label: '已冻结',
    status: 'frozen',
    tone: 'danger',
  },
  {
    description: '信息状态，用于进行中、已排期、精修中等中性进度状态。',
    label: '进行中',
    status: 'processing',
    tone: 'info',
  },
]

const meta = {
  title: 'Components/StatusBadge',
  component: StatusBadge,
  parameters: {
    docs: {
      description: {
        component: [
          'StatusBadge 是订单、生产、售后、审核和风险列表中的紧凑状态标签。',
          '',
          '使用场景：表格单元格、详情摘要、进度节点、风险记录和审核记录。',
          '',
          '复用边界：组件只呈现状态文案、视觉语义和辅助说明；业务状态码、状态机、权限和下一步动作由页面或领域层决定。',
          '',
          '状态口径：tone 表达视觉语义，status 仅作为稳定状态标识透传到 data-status，description 以屏幕阅读器文本补充状态含义。',
          '',
          '文案边界：label 和 description 由调用方传入，组件不生成业务文案。',
        ].join('\n'),
      },
    },
  },
  args: {
    label: '待审核',
    status: 'reviewing',
    tone: 'warning',
  },
} satisfies Meta<typeof StatusBadge>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const ToneMatrix: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      {toneExamples.map((item) => (
        <StatusBadge
          description={item.description}
          key={item.status}
          label={item.label}
          status={item.status}
          tone={item.tone}
        />
      ))}
    </div>
  ),
}

export const WithAccessibleDescription: Story = {
  args: {
    description: '候选照片不足 6 张，暂不能启动生产。',
    label: '候选不足',
    status: 'insufficient-candidates',
    tone: 'warning',
  },
}

export const InDenseList: Story = {
  render: () => (
    <div className="grid max-w-xl gap-3 rounded-md border p-4 text-sm">
      {[
        ['订单 LP20260609001', '精修中', 'retouching', 'info'],
        ['提现 WD20260609002', '待审核', 'reviewing', 'warning'],
        ['客诉 RISK20260609003', '高风险', 'high-risk', 'danger'],
      ].map(([title, label, status, tone]) => (
        <div className="flex items-center justify-between gap-4" key={status}>
          <span className="font-medium">{title}</span>
          <StatusBadge label={label} status={status} tone={tone as StatusBadgeTone} />
        </div>
      ))}
    </div>
  ),
}
