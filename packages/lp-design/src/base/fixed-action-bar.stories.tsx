import type { Meta, StoryObj } from '@storybook/react'

import { FixedActionBar } from './fixed-action-bar'

const meta = {
  title: 'Components/FixedActionBar',
  component: FixedActionBar,
  parameters: {
    docs: {
      description: {
        component: [
          'FixedActionBar 是页面底部固定操作区，用于保存栏、批量操作栏和需要跨长页面保持可见的主操作。',
          '',
          '使用场景：售卖策略保存、设置未保存提醒、批量审核、配额调整和长表单提交。',
          '',
          '复用边界：组件负责固定布局、摘要、错误提示、主次操作和禁用原因；表单 dirty 状态、校验、提交结果和确认弹窗由页面或表单机制注入。',
          '',
          '状态口径：默认态展示摘要和操作；disabled 配合 disabledReason 说明不可点击原因；loading 表示提交中；error 用于当前操作区错误反馈。',
          '',
          '不内置业务规则：不保存数据、不处理路由跳转、不判断权限、不拦截离开页面。',
        ].join('\n'),
      },
    },
  },
  args: {
    primaryAction: {
      label: '保存策略',
      onClick: () => undefined,
    },
    secondaryActions: [
      {
        label: '重置',
        onClick: () => undefined,
        variant: 'outline',
      },
    ],
    summary: '已修改 3 项售卖策略',
  },
} satisfies Meta<typeof FixedActionBar>

export default meta

type Story = StoryObj<typeof meta>

export const SaveBar: Story = {}

export const WithDisabledReason: Story = {
  args: {
    primaryAction: {
      disabled: true,
      disabledReason: '至少选择一个套餐后才能保存策略。',
      label: '保存策略',
      onClick: () => undefined,
    },
    secondaryActions: [],
    summary: '当前没有可保存的策略变更',
  },
}

export const Submitting: Story = {
  args: {
    primaryAction: {
      label: '保存中',
      loading: true,
      onClick: () => undefined,
    },
    secondaryActions: [
      {
        disabled: true,
        label: '重置',
        onClick: () => undefined,
        variant: 'outline',
      },
    ],
    summary: '正在保存系统设置',
  },
}

export const WithError: Story = {
  args: {
    error: '保存失败，请检查返修 SLA 是否填写完整。',
    primaryAction: {
      label: '重新保存',
      onClick: () => undefined,
    },
    secondaryActions: [
      {
        label: '放弃修改',
        onClick: () => undefined,
        variant: 'outline',
      },
    ],
    summary: '仍有 2 项未保存变更',
  },
}

export const BatchActions: Story = {
  args: {
    primaryAction: {
      label: '批量通过',
      onClick: () => undefined,
    },
    secondaryActions: [
      {
        label: '批量拒绝',
        onClick: () => undefined,
        variant: 'destructive',
      },
      {
        label: '取消选择',
        onClick: () => undefined,
        variant: 'outline',
      },
    ],
    summary: '已选择 12 条提现申请',
  },
}
