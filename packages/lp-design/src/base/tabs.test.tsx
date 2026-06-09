import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs'

describe('Tabs', () => {
  it('switches the visible panel from accessible tab triggers', async () => {
    const user = userEvent.setup()

    render(
      <Tabs defaultValue="base">
        <TabsList aria-label="订单详情视图">
          <TabsTrigger value="base">基础信息</TabsTrigger>
          <TabsTrigger value="album">相册视图</TabsTrigger>
        </TabsList>
        <TabsContent value="base">客户与订单基础信息</TabsContent>
        <TabsContent value="album">相册照片与访问数据</TabsContent>
      </Tabs>,
    )

    expect(screen.getByRole('tab', { name: '基础信息' })).toHaveAttribute('data-state', 'active')
    expect(screen.getByRole('tabpanel', { name: '基础信息' })).toHaveTextContent(
      '客户与订单基础信息',
    )

    await user.click(screen.getByRole('tab', { name: '相册视图' }))

    expect(screen.getByRole('tab', { name: '相册视图' })).toHaveAttribute('data-state', 'active')
    expect(screen.getByRole('tabpanel', { name: '相册视图' })).toHaveTextContent(
      '相册照片与访问数据',
    )
  })

  it('keeps disabled tab triggers unavailable', () => {
    render(
      <Tabs defaultValue="base">
        <TabsList aria-label="生产管线">
          <TabsTrigger value="base">标准精修</TabsTrigger>
          <TabsTrigger disabled value="master">
            大师精修
          </TabsTrigger>
        </TabsList>
      </Tabs>,
    )

    expect(screen.getByRole('tab', { name: '大师精修' })).toBeDisabled()
  })
})
