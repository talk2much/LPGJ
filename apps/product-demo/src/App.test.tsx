import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import App from './App'
import { renderProductDemo } from './test/render-product-demo'

const merchantNavItems = [
  ['概览', '商家工作台概览'],
  ['订单中心', '订单中心'],
  ['售卖管理', '售卖管理'],
  ['经营分析', '经营分析'],
  ['生产工单', '生产工单'],
  ['售后与返修', '售后与返修'],
  ['财务结算', '财务结算'],
  ['设置', '商家设置'],
] as const

const platformNavItems = [
  ['运营大盘', '运营大盘'],
  ['商户管理', '商户管理'],
  ['专家管理', '专家管理'],
  ['销售管理', '销售管理'],
  ['财务审核', '财务审核'],
  ['风控中心', '风控中心'],
  ['系统设置', '系统设置'],
] as const

describe('Product Demo platform entry', () => {
  it('shows all product platform cards and only enables the first two prototypes', () => {
    renderProductDemo(<App />)

    expect(screen.getByRole('heading', { name: '产品 Demo 平台原型' })).toBeInTheDocument()

    expect(screen.getByRole('article', { name: '商家工作台' })).toBeInTheDocument()
    expect(screen.getByRole('article', { name: '平台 Web 管理' })).toBeInTheDocument()
    expect(screen.getByRole('article', { name: '用户小程序' })).toBeInTheDocument()
    expect(screen.getByRole('article', { name: '商家小程序' })).toBeInTheDocument()
    expect(screen.getByRole('article', { name: '专家工作台' })).toBeInTheDocument()

    for (const title of ['商家工作台', '平台 Web 管理', '用户小程序', '商家小程序', '专家工作台']) {
      const platformCard = screen.getByRole('article', { name: title })
      const background = platformCard.querySelector('img[alt=""]')
      expect(background).toHaveAttribute('src', expect.stringContaining('.png'))
    }

    expect(screen.getByRole('button', { name: '进入商家工作台' })).toBeEnabled()
    expect(screen.getByRole('button', { name: '进入平台 Web 管理' })).toBeEnabled()
    expect(screen.getAllByText('规划中')).toHaveLength(3)
  })
})

describe('Product Demo merchant workspace prototype', () => {
  it('enters the merchant workspace and renders every first-level navigation page', async () => {
    const user = userEvent.setup()
    renderProductDemo(<App />)

    await user.click(screen.getByRole('button', { name: '进入商家工作台' }))
    expect(screen.getByRole('heading', { name: '商家工作台概览' })).toBeInTheDocument()

    for (const [navLabel, heading] of merchantNavItems) {
      await user.click(screen.getByRole('button', { name: navLabel }))
      expect(screen.getByRole('heading', { name: heading })).toBeInTheDocument()
    }
  })

  it('shows merchant overview and analytics charts from local demo fixtures', async () => {
    const user = userEvent.setup()
    renderProductDemo(<App />)

    await user.click(screen.getByRole('button', { name: '进入商家工作台' }))

    expect(screen.getByRole('group', { name: '7 天经营趋势' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: '商家工作台 7 天经营趋势图' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: '经营分析' }))

    expect(screen.getByRole('group', { name: '二销转化漏斗图' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: '二销转化漏斗图' })).toBeInTheDocument()
    expect(screen.getByRole('group', { name: 'ROI 与二销收入趋势' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'ROI 与二销收入趋势图' })).toBeInTheDocument()
  })

  it('keeps order detail interactions local: candidate shortage, upload retry, and production launch', async () => {
    const user = userEvent.setup()
    renderProductDemo(<App />)

    await user.click(screen.getByRole('button', { name: '进入商家工作台' }))
    await user.click(screen.getByRole('button', { name: '订单中心' }))
    await user.click(screen.getByRole('button', { name: '查看订单详情 丽江雪山旅拍' }))

    expect(screen.getByRole('heading', { name: '订单详情：丽江雪山旅拍' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '启动生产' })).toBeDisabled()
    expect(screen.getByText('还需选择 2 张大师候选')).toBeInTheDocument()

    const failedUpload = screen.getByText('DSC_0006.RAW').closest('li') as HTMLElement
    expect(failedUpload).not.toBeNull()
    expect(within(failedUpload).getByText('网络中断，等待重试')).toBeInTheDocument()
    await user.click(within(failedUpload).getByRole('button', { name: '重试' }))
    expect(within(failedUpload).getByText('已上传')).toBeInTheDocument()

    const selectPhotoButtons = screen.getAllByRole('button', { name: '选择照片' })
    await user.click(selectPhotoButtons[0]!)
    await user.click(selectPhotoButtons[1]!)
    await user.click(screen.getByRole('button', { name: '启动生产' }))

    expect(screen.getByText('生产已启动')).toBeInTheDocument()
    expect(screen.getByText('双管线进度已同步到生产工单')).toBeInTheDocument()
  })
})

describe('Product Demo platform web management prototype', () => {
  it('enters platform web management and renders every first-level navigation page', async () => {
    const user = userEvent.setup()
    renderProductDemo(<App />)

    await user.click(screen.getByRole('button', { name: '进入平台 Web 管理' }))
    expect(screen.getByRole('heading', { name: '运营大盘' })).toBeInTheDocument()

    for (const [navLabel, heading] of platformNavItems) {
      await user.click(screen.getByRole('button', { name: navLabel }))
      expect(screen.getByRole('heading', { name: heading })).toBeInTheDocument()
    }
  })

  it('shows platform operations dashboard chart without removing task actions', async () => {
    const user = userEvent.setup()
    renderProductDemo(<App />)

    await user.click(screen.getByRole('button', { name: '进入平台 Web 管理' }))

    expect(screen.getByRole('group', { name: '平台运营趋势' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: '平台 GMV、活跃商户和积压任务趋势图' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /华东修图任务积压 18 单/ })).toBeInTheDocument()
  })

  it('requires a rejection reason before updating a withdrawal audit locally', async () => {
    const user = userEvent.setup()
    renderProductDemo(<App />)

    await user.click(screen.getByRole('button', { name: '进入平台 Web 管理' }))
    await user.click(screen.getByRole('button', { name: '财务审核' }))
    await user.click(screen.getByRole('button', { name: '审核提现 WD-20260609-01' }))

    expect(screen.getByRole('dialog', { name: '审核提现申请' })).toBeInTheDocument()
    await user.click(screen.getByRole('radio', { name: /拒绝/ }))
    expect(screen.getByRole('button', { name: '提交审核结果' })).toBeDisabled()

    await user.type(screen.getByLabelText('拒绝原因'), '收款账户信息需补充')
    await user.click(screen.getByRole('button', { name: '提交审核结果' }))

    const auditedRow = screen.getByRole('row', { name: /WD-20260609-01/ })
    expect(within(auditedRow).getByText('已拒绝')).toBeInTheDocument()
    expect(within(auditedRow).getByText('收款账户信息需补充')).toBeInTheDocument()
  })
})

describe('Product Demo app shell', () => {
  it('renders without external API providers', () => {
    renderProductDemo(<App />)

    expect(screen.queryByText('API')).not.toBeInTheDocument()
  })
})
