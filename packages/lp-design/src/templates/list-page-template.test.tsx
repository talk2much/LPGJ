import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { EmptyState } from '../base/empty-state'
import { ListPageTemplate } from './list-page-template'

describe('ListPageTemplate', () => {
  it('composes title, actions, filters, toolbar, content, and pagination', () => {
    render(
      <ListPageTemplate
        actions={<button type="button">导出</button>}
        content={<table aria-label="商户列表" />}
        description="管理平台入驻商户和合作状态。"
        filters={<div>城市筛选</div>}
        pagination={<nav aria-label="分页">第 1 页</nav>}
        title="商户管理"
        toolbar={<div>批量冻结</div>}
      />,
    )

    expect(screen.getByRole('heading', { level: 1, name: '商户管理' })).toBeVisible()
    expect(screen.getByText('管理平台入驻商户和合作状态。')).toBeVisible()
    expect(screen.getByRole('button', { name: '导出' })).toBeVisible()
    expect(screen.getByText('城市筛选')).toBeVisible()
    expect(screen.getByText('批量冻结')).toBeVisible()
    expect(screen.getByRole('table', { name: '商户列表' })).toBeVisible()
    expect(screen.getByRole('navigation', { name: '分页' })).toBeVisible()
  })

  it('uses the empty state slot when the page has no rows', () => {
    render(
      <ListPageTemplate
        content={<table aria-label="任务列表" />}
        emptyState={<EmptyState title="暂无调度任务" />}
        isEmpty
        title="任务调度台"
      />,
    )

    expect(screen.getByRole('heading', { level: 1, name: '任务调度台' })).toBeVisible()
    expect(screen.getByRole('heading', { name: '暂无调度任务' })).toBeVisible()
    expect(screen.queryByRole('table', { name: '任务列表' })).not.toBeInTheDocument()
  })
})
