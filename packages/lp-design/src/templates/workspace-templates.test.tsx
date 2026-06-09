import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { EmptyState } from '../base/empty-state'
import { I18nProvider } from '../i18n'
import { AnalyticsPageTemplate } from './analytics-page-template'
import { DetailWorkspaceTemplate } from './detail-workspace-template'
import { SettingsPageTemplate } from './settings-page-template'

describe('workspace templates', () => {
  it('composes a detail workspace with breadcrumb, summary, sections, aside, and action bar', () => {
    render(
      <DetailWorkspaceTemplate
        actionBar={<div>保存详情</div>}
        aside={<div>处理时间线</div>}
        breadcrumb={<a href="/orders">订单中心</a>}
        content={<section>生产进度</section>}
        sections={<nav aria-label="详情分区">基础信息</nav>}
        summary={<div>订单摘要</div>}
        title="订单详情"
      />,
    )

    expect(screen.getByRole('heading', { name: '订单详情' })).toBeVisible()
    expect(screen.getByRole('navigation', { name: '面包屑' })).toBeVisible()
    expect(screen.getByText('订单摘要')).toBeVisible()
    expect(screen.getByText('处理时间线')).toBeVisible()
    expect(screen.getByText('保存详情')).toBeVisible()
  })

  it('renders analytics charts or empty state with optional details and insights', () => {
    render(
      <AnalyticsPageTemplate
        charts={<div>转化趋势图</div>}
        description="查看二销转化和 ROI"
        details={<div>相册排行</div>}
        emptyState={<EmptyState title="暂无成交数据" />}
        filters={<div>时间范围</div>}
        insights={<div>建议调整套餐</div>}
        isEmpty
        metrics={<div>客单价 320 元</div>}
        title="经营分析"
      />,
    )

    expect(screen.getByRole('heading', { name: '经营分析' })).toBeVisible()
    expect(screen.getByText('时间范围')).toBeVisible()
    expect(screen.getByText('客单价 320 元')).toBeVisible()
    expect(screen.getByRole('heading', { name: '暂无成交数据' })).toBeVisible()
    expect(screen.queryByText('转化趋势图')).not.toBeInTheDocument()
    expect(screen.getByText('建议调整套餐')).toBeVisible()
  })

  it('shows dirty state, navigation, help, and action bar in settings pages', () => {
    render(
      <SettingsPageTemplate
        actionBar={<div>保存设置</div>}
        content={<form aria-label="店铺信息">店铺名称</form>}
        description="维护店铺基础资料"
        dirty
        help="修改后会影响用户看到的店铺信息"
        navigation={<nav aria-label="设置分组">店铺信息</nav>}
        title="店铺设置"
      />,
    )

    expect(screen.getByRole('heading', { name: '店铺设置' })).toBeVisible()
    expect(screen.getByText('当前修改尚未保存')).toBeVisible()
    expect(screen.getByRole('navigation', { name: '设置分组' })).toBeVisible()
    expect(screen.getByRole('form', { name: '店铺信息' })).toBeVisible()
    expect(screen.getByText('保存设置')).toBeVisible()
  })

  it('supports templates with only required content', () => {
    render(
      <>
        <DetailWorkspaceTemplate content={<div>只读详情</div>} title="商户详情" />
        <AnalyticsPageTemplate charts={<div>收入图表</div>} title="财务大盘" />
        <SettingsPageTemplate content={<div>账号安全表单</div>} title="账号安全" />
      </>,
    )

    expect(screen.getByRole('heading', { name: '商户详情' })).toBeVisible()
    expect(screen.getByText('只读详情')).toBeVisible()
    expect(screen.getByRole('heading', { name: '财务大盘' })).toBeVisible()
    expect(screen.getByText('收入图表')).toBeVisible()
    expect(screen.getByRole('heading', { name: '账号安全' })).toBeVisible()
  })

  it('uses localized template landmarks and default state text', () => {
    render(
      <I18nProvider locale="en-US">
        <DetailWorkspaceTemplate
          breadcrumb={<a href="/orders">Orders</a>}
          content={<div>Readonly detail</div>}
          title="Order detail"
        />
        <AnalyticsPageTemplate charts={<div>Revenue chart</div>} title="Revenue dashboard" />
        <SettingsPageTemplate content={<div>Security form</div>} dirty title="Security" />
      </I18nProvider>,
    )

    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeVisible()
    expect(screen.getByRole('region', { name: 'Charts' })).toBeVisible()
    expect(screen.getByText('Unsaved changes')).toBeVisible()
  })
})
