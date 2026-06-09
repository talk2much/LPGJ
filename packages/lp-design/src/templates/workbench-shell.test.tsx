import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { I18nProvider } from '../i18n'
import { WorkbenchShell } from './workbench-shell'

describe('WorkbenchShell', () => {
  it('lays out navigation, header, breadcrumb, feedback, and main content slots', () => {
    render(
      <WorkbenchShell
        breadcrumb={<span>订单中心 / 订单详情</span>}
        feedback={<span>同步完成</span>}
        header={<button type="button">打开通知</button>}
        sidebar={<nav>商家导航</nav>}
      >
        <section>订单基础信息</section>
      </WorkbenchShell>,
    )

    expect(screen.getByRole('complementary', { name: '主导航' })).toHaveTextContent('商家导航')
    expect(screen.getByRole('banner')).toHaveTextContent('打开通知')
    expect(screen.getByRole('navigation', { name: '面包屑' })).toHaveTextContent(
      '订单中心 / 订单详情',
    )
    expect(screen.getByRole('status')).toHaveTextContent('同步完成')
    expect(screen.getByRole('main')).toHaveTextContent('订单基础信息')
  })

  it('omits optional breadcrumb and feedback slots when they are not provided', () => {
    render(
      <WorkbenchShell header={<span>顶部栏</span>} sidebar={<nav>平台导航</nav>}>
        <section>运营大盘</section>
      </WorkbenchShell>,
    )

    expect(screen.queryByRole('navigation', { name: '面包屑' })).not.toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(screen.getByRole('main')).toHaveTextContent('运营大盘')
  })

  it('uses localized navigation and breadcrumb labels', () => {
    render(
      <I18nProvider locale="en-US">
        <WorkbenchShell
          breadcrumb={<span>Dashboard / Detail</span>}
          header={<span>Header</span>}
          sidebar={<nav>Platform navigation</nav>}
        >
          <section>Dashboard content</section>
        </WorkbenchShell>
      </I18nProvider>,
    )

    expect(screen.getByRole('complementary', { name: 'Main navigation' })).toHaveTextContent(
      'Platform navigation',
    )
    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toHaveTextContent(
      'Dashboard / Detail',
    )
  })
})
