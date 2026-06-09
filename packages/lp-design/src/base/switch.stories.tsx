import type { Meta, StoryObj } from '@storybook/react'

import { Label } from './label'
import { Switch } from './switch'

const meta = {
  title: 'Components/Switch',
  component: Switch,
  parameters: {
    docs: {
      description: {
        component: '基础开关控件，适合即时生效的布尔状态切换。',
      },
    },
  },
} satisfies Meta<typeof Switch>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Switch id="compare-mode" />
      <Label htmlFor="compare-mode">显示原片对比</Label>
    </div>
  ),
}

export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Switch id="switch-off" />
        <Label htmlFor="switch-off">关闭</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch checked id="switch-on" />
        <Label htmlFor="switch-on">开启</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch disabled id="switch-disabled" />
        <Label htmlFor="switch-disabled">禁用</Label>
      </div>
    </div>
  ),
}
