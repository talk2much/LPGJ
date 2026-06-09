import type { Meta, StoryObj } from '@storybook/react'

import { Button } from '../base/button'
import { FixedActionBar } from '../base/fixed-action-bar'
import { Input } from '../base/input'
import { SettingsPageTemplate } from './settings-page-template'

const navigation = (
  <nav className="space-y-1 text-sm">
    {['店铺资料', '售卖策略', '二销设置', '通知配置'].map((item) => (
      <a className="block rounded-md px-3 py-2 hover:bg-muted" href="#" key={item}>
        {item}
      </a>
    ))}
  </nav>
)

const content = (
  <div className="grid gap-4">
    <label className="grid gap-2 text-sm font-medium">
      店铺名称
      <Input defaultValue="海屿旅拍" />
    </label>
    <label className="grid gap-2 text-sm font-medium">
      联系电话
      <Input defaultValue="13800000000" />
    </label>
    <label className="grid gap-2 text-sm font-medium">
      默认拍摄城市
      <Input defaultValue="三亚" />
    </label>
  </div>
)

const meta = {
  title: 'Templates/SettingsPageTemplate',
  component: SettingsPageTemplate,
  parameters: {
    docs: {
      description: {
        component: '配置页模板，组织设置分组导航、表单内容、帮助说明和固定保存区。',
      },
    },
  },
  args: {
    actionBar: (
      <FixedActionBar
        className="static shadow-none"
        primaryAction={{ label: '保存设置', onClick: () => undefined }}
        secondaryActions={[{ label: '重置', onClick: () => undefined }]}
        summary="保存后将影响商家后台展示信息"
      />
    ),
    content,
    description: '用于售卖管理、系统设置、店铺信息和账号安全页面。',
    help: '模板不管理表单 schema、校验、提交状态或接口错误映射，这些由页面和表单机制注入。',
    navigation,
    title: '店铺设置',
  },
} satisfies Meta<typeof SettingsPageTemplate>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Dirty: Story = {
  args: {
    dirty: true,
  },
}

export const WithoutNavigation: Story = {
  args: {
    navigation: undefined,
  },
}
