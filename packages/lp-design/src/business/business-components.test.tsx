import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Button } from '../base/button'
import { EmptyState } from '../base/empty-state'
import { ErrorState } from '../base/error-state'
import { I18nProvider } from '../i18n'
import { AlbumSummaryPanel } from './album-summary-panel'
import { AuditDecisionDialog } from './audit-decision-dialog'
import { ChartFrame } from './chart-frame'
import { EChartsChart } from './echarts-chart'
import { EntityTableShell } from './entity-table-shell'
import { FunnelInsight } from './funnel-insight'
import { MetricStrip } from './metric-strip'
import { MoneySummary } from './money-summary'
import { PhotoAssetGrid } from './photo-asset-grid'
import { PipelineProgress } from './pipeline-progress'
import { QuotaActionBar } from './quota-action-bar'
import { RiskSeverityBadge } from './risk-severity-badge'
import { UploadDropzone } from './upload-dropzone'

describe('business components', () => {
  it('renders metric and table shells with user visible actions and states', async () => {
    const user = userEvent.setup()
    const onMetricClick = vi.fn()

    render(
      <>
        <MetricStrip
          error="指标加载失败"
          metrics={[
            {
              id: 'revenue',
              label: '累计营收',
              onClick: onMetricClick,
              trend: '较昨日 +12%',
              unit: '元',
              value: '12,800',
            },
          ]}
        />
        <EntityTableShell
          batchActions={<Button>批量冻结</Button>}
          description="管理待审核商户"
          emptyState={<EmptyState title="暂无商户" />}
          filters={<span>城市筛选</span>}
          isEmpty
          pagination={<nav aria-label="分页">第 1 页</nav>}
          table={<table aria-label="商户列表" />}
          title="商户管理"
        />
      </>,
    )

    expect(screen.getByRole('region', { name: '指标摘要' })).toHaveAttribute(
      'aria-label',
      '指标摘要',
    )
    expect(screen.getByText('指标加载失败')).toBeVisible()

    await user.click(screen.getByRole('button', { name: /累计营收/ }))

    expect(onMetricClick).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('region', { name: '商户管理' })).toBeVisible()
    expect(screen.getByRole('heading', { name: '暂无商户' })).toBeVisible()
    expect(screen.queryByRole('table', { name: '商户列表' })).not.toBeInTheDocument()
  })

  it('supports photo asset preview, selection, and disabled reasons', async () => {
    const user = userEvent.setup()
    const onPreview = vi.fn()
    const onSelect = vi.fn()

    render(
      <PhotoAssetGrid
        assets={[
          {
            assetTypeLabel: '底片',
            id: 'raw-1',
            inAlbum: true,
            meta: '10:30 上传',
            selected: true,
            statusLabel: '已入册',
            thumbnailAlt: '底片 1',
            thumbnailSrc: '/raw-1.jpg',
          },
          {
            assetTypeLabel: '大师候选',
            disabled: true,
            disabledReason: '照片正在上传，暂不可操作',
            id: 'raw-2',
            statusLabel: '上传中',
            thumbnailAlt: '底片 2',
            thumbnailSrc: '/raw-2.jpg',
          },
        ]}
        onPreviewPhoto={onPreview}
        onSelectPhoto={onSelect}
      />,
    )

    await user.click(screen.getByRole('button', { name: '底片 1' }))
    await user.click(screen.getByRole('button', { name: '已选择' }))

    const disabledButton = screen.getByRole('button', { name: '选择照片' })
    expect(disabledButton).toBeDisabled()
    expect(disabledButton).toHaveAccessibleDescription('照片正在上传，暂不可操作')
    expect(onPreview).toHaveBeenCalledTimes(1)
    expect(onSelect).toHaveBeenCalledTimes(1)
  })

  it('renders upload queue retry and remove actions', async () => {
    const user = userEvent.setup()
    const onBrowse = vi.fn()
    const onRetry = vi.fn()
    const onRemove = vi.fn()

    render(
      <UploadDropzone
        disabledReason="订单已归档，不能继续上传"
        items={[
          {
            error: '格式不支持',
            id: 'failed',
            name: 'IMG_001.raw',
            progress: 35,
            statusLabel: '上传失败',
          },
        ]}
        onBrowse={onBrowse}
        onRemoveItem={onRemove}
        onRetryItem={onRetry}
      />,
    )

    expect(screen.getByRole('button', { name: '选择文件夹' })).toBeDisabled()
    await user.click(screen.getByRole('button', { name: '重试' }))
    await user.click(screen.getByRole('button', { name: '移除' }))

    expect(screen.getByRole('region', { name: '底片上传' })).toBeVisible()
    expect(screen.getByText('订单已归档，不能继续上传')).toBeVisible()
    expect(onBrowse).not.toHaveBeenCalled()
    expect(onRetry).toHaveBeenCalledTimes(1)
    expect(onRemove).toHaveBeenCalledTimes(1)
  })

  it('shows quota, pipeline, album, funnel, money, and risk summaries', async () => {
    const user = userEvent.setup()
    const onAction = vi.fn()
    const onFunnelStep = vi.fn()

    render(
      <>
        <QuotaActionBar
          actionLabel="启动生产"
          disabledReason="还需选择 2 张大师精修候选"
          onAction={onAction}
          requiredCount={5}
          selectedCount={3}
          totalUploadCount={120}
          uploadedCount={120}
        />
        <PipelineProgress
          historyAction={<Button>查看历史</Button>}
          nodes={[
            {
              exceptionReason: '专家处理超时',
              id: 'master',
              label: '大师精修',
              statusLabel: '异常',
              tone: 'danger',
            },
          ]}
          title="生产进度"
        />
        <AlbumSummaryPanel
          meta="有效期至 2026-06-30"
          stats={[{ id: 'visits', label: '访问量', value: 320 }]}
          statusLabel="已发布"
          title="海边旅拍相册"
        />
        <FunnelInsight
          steps={[
            {
              dropoffReason: '加购转化偏低',
              id: 'cart',
              label: '加购',
              onClick: onFunnelStep,
              rate: '32%',
              value: 88,
            },
          ]}
          suggestions={['调整加购套餐价格']}
          title="二销漏斗"
        />
        <MoneySummary
          actionLabel="申请提现"
          amounts={[
            { id: 'available', label: '可提现余额', note: '存在冻结金额', value: '8,000 元' },
          ]}
          disabledReason="存在未处理风控事项，暂不可提现"
          onAction={onAction}
          title="资产概览"
        />
        <RiskSeverityBadge deadline="24 小时内" owner="平台运营" severity="high" />
      </>,
    )

    expect(screen.getByText('已选候选 3 / 5，上传完成 120 / 120')).toBeVisible()
    expect(screen.getByRole('button', { name: '启动生产' })).toBeDisabled()
    expect(screen.getByText('专家处理超时')).toBeVisible()
    expect(screen.getByText('有效期至 2026-06-30')).toBeVisible()
    expect(screen.getByText('调整加购套餐价格')).toBeVisible()
    expect(screen.getByRole('button', { name: '申请提现' })).toBeDisabled()
    expect(screen.getByText('高风险')).toHaveAccessibleDescription(
      '责任方：平台运营，处理时限：24 小时内',
    )

    await user.click(screen.getByRole('button', { name: /加购/ }))

    expect(onFunnelStep).toHaveBeenCalledTimes(1)
    expect(onAction).not.toHaveBeenCalled()
  })

  it('submits audit decisions only after required reason is provided', async () => {
    const user = userEvent.setup()
    const onDecisionChange = vi.fn()
    const onReasonChange = vi.fn()
    const onSubmit = vi.fn()

    const { rerender } = render(
      <AuditDecisionDialog
        decisions={[
          { description: '允许继续提现', label: '通过', value: 'approve' },
          { description: '退回补充材料', label: '拒绝', value: 'reject' },
        ]}
        onDecisionChange={onDecisionChange}
        onOpenChange={vi.fn()}
        onReasonChange={onReasonChange}
        onSubmit={onSubmit}
        open
        reason=""
        reasonRequired
        selectedDecision="reject"
        subject="提现金额 8,000 元"
        title="提现审核"
      />,
    )

    expect(screen.getByRole('dialog', { name: '提现审核' })).toBeVisible()
    expect(screen.getByRole('button', { name: '提交审核结果' })).toBeDisabled()

    await user.type(screen.getByLabelText('拒绝原因'), '材料不完整')

    expect(onReasonChange).toHaveBeenCalled()

    rerender(
      <AuditDecisionDialog
        decisions={[{ label: '拒绝', value: 'reject' }]}
        error="审核对象状态已变化"
        onDecisionChange={onDecisionChange}
        onOpenChange={vi.fn()}
        onReasonChange={onReasonChange}
        onSubmit={onSubmit}
        open
        reason="材料不完整"
        reasonRequired
        selectedDecision="reject"
        subject="提现金额 8,000 元"
        title="提现审核"
      />,
    )

    await user.click(screen.getByRole('button', { name: '提交审核结果' }))

    expect(screen.getByText('审核对象状态已变化')).toBeVisible()
    expect(onSubmit).toHaveBeenCalledTimes(1)
  })

  it('renders explicit empty and error slots for asset grids and table shells', () => {
    render(
      <>
        <PhotoAssetGrid assets={[]} emptyState={<EmptyState title="暂无底片" />} />
        <PhotoAssetGrid assets={[]} errorState={<ErrorState title="底片列表加载失败" />} />
        <EntityTableShell
          errorState={<ErrorState title="任务列表加载失败" />}
          table={<table aria-label="任务列表" />}
          title="任务调度台"
        />
      </>,
    )

    expect(screen.getByRole('heading', { name: '暂无底片' })).toBeVisible()
    expect(screen.getAllByRole('alert')[0]).toHaveTextContent('底片列表加载失败')
    expect(screen.getAllByRole('alert')[1]).toHaveTextContent('任务列表加载失败')
    expect(screen.queryByRole('table', { name: '任务列表' })).not.toBeInTheDocument()
  })

  it('covers minimal readonly variants without optional actions or details', async () => {
    const user = userEvent.setup()
    const onDecisionChange = vi.fn()

    render(
      <>
        <MetricStrip loading metrics={[{ id: 'orders', label: '今日订单', value: 8 }]} />
        <AlbumSummaryPanel statusLabel="未发布" title="未发布相册" />
        <FunnelInsight steps={[{ id: 'view', label: '浏览', value: 120 }]} title="浏览漏斗" />
        <MoneySummary
          amounts={[{ id: 'pending', label: '待结算金额', value: '2,000 元' }]}
          loading
          title="结算摘要"
        />
        <PipelineProgress
          loading
          nodes={[{ id: 'base', label: '基础初修', statusLabel: '处理中' }]}
          title="标准精修管线"
        />
        <UploadDropzone dragging uploading />
        <RiskSeverityBadge severity="low" />
        <RiskSeverityBadge severity="medium" />
        <RiskSeverityBadge severity="critical" />
        <AuditDecisionDialog
          decisions={[{ label: '通过', value: 'approve' }]}
          onDecisionChange={onDecisionChange}
          onOpenChange={vi.fn()}
          onSubmit={vi.fn()}
          open
          subject="专家认证材料"
          title="专家审核"
        />
      </>,
    )

    expect(screen.getByText('今日订单')).toBeVisible()
    expect(screen.getByText('未发布相册')).toBeVisible()
    expect(screen.getByText('浏览漏斗')).toBeVisible()
    expect(screen.getByText('待结算金额')).toBeVisible()
    expect(screen.getByText('标准精修管线')).toBeVisible()
    expect(screen.getByText('拖拽底片到这里，或选择文件夹')).toBeVisible()
    expect(screen.getByText('低风险')).toBeVisible()
    expect(screen.getByText('中风险')).toBeVisible()
    expect(screen.getByText('严重风险')).toBeVisible()

    await user.click(screen.getByLabelText('通过'))

    expect(onDecisionChange).toHaveBeenCalledWith('approve')
  })

  it('uses localized fallback text across business components', () => {
    render(
      <I18nProvider locale="en-US">
        <MetricStrip metrics={[{ id: 'orders', label: 'Orders', value: 8 }]} />
        <UploadDropzone
          items={[
            {
              error: 'Unsupported format',
              id: 'failed',
              name: 'IMG_001.raw',
              statusLabel: 'Failed',
            },
          ]}
          onRemoveItem={vi.fn()}
          onRetryItem={vi.fn()}
        />
        <PhotoAssetGrid
          assets={[
            {
              assetTypeLabel: 'Raw photo',
              id: 'raw-1',
              inAlbum: true,
              selected: true,
              starred: true,
              statusLabel: 'Ready',
              thumbnailAlt: 'Raw photo 1',
              thumbnailSrc: '/raw-1.jpg',
            },
          ]}
        />
        <QuotaActionBar
          actionLabel="Start production"
          onAction={vi.fn()}
          requiredCount={5}
          selectedCount={3}
          totalUploadCount={120}
          uploadedCount={120}
        />
        <RiskSeverityBadge deadline="24 hours" owner="Operations" severity="critical" />
      </I18nProvider>,
    )

    expect(screen.getByRole('region', { name: 'Metric summary' })).toBeVisible()
    expect(screen.getByRole('region', { name: 'Photo upload' })).toBeVisible()
    expect(screen.getByText('Drag photos here, or choose a folder')).toBeVisible()
    expect(screen.getByRole('button', { name: 'Choose folder' })).toBeVisible()
    expect(screen.getByRole('button', { name: 'Retry' })).toBeVisible()
    expect(screen.getByRole('button', { name: 'Remove' })).toBeVisible()
    expect(screen.getByText('In album')).toBeVisible()
    expect(screen.getByText('Starred')).toBeVisible()
    expect(screen.getByRole('button', { name: 'Selected' })).toBeVisible()
    expect(screen.getByText('Selected candidates 3 / 5, uploads complete 120 / 120')).toBeVisible()
    expect(screen.getByText('Critical risk')).toHaveAccessibleDescription(
      'Owner: Operations, Deadline: 24 hours',
    )

    render(
      <I18nProvider locale="en-US">
        <AuditDecisionDialog
          decisions={[{ label: 'Reject', value: 'reject' }]}
          onDecisionChange={vi.fn()}
          onOpenChange={vi.fn()}
          onReasonChange={vi.fn()}
          onSubmit={vi.fn()}
          open
          reasonRequired
          selectedDecision="reject"
          subject="Withdrawal request"
          title="Audit"
        />
      </I18nProvider>,
    )

    expect(screen.getByText('Audit decision')).toBeVisible()
    expect(screen.getByLabelText('Rejection reason')).toBeVisible()
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeVisible()
    expect(screen.getByRole('button', { name: 'Submit audit result' })).toBeVisible()
  })

  it('renders chart frame states and accessible chart surface', () => {
    const onReady = vi.fn()

    render(
      <>
        <ChartFrame description="近 7 天成交金额走势" timeRange="最近 7 天" title="7 天经营趋势">
          <EChartsChart
            description="展示每日成交金额"
            label="7 天经营趋势图"
            onChartReady={onReady}
            option={{
              series: [{ data: [42, 51, 48], type: 'bar' }],
              xAxis: { data: ['D1', 'D2', 'D3'], type: 'category' },
              yAxis: { type: 'value' },
            }}
          />
        </ChartFrame>
        <ChartFrame empty title="空图表" />
        <ChartFrame error="趋势数据加载失败" title="错误图表" />
        <ChartFrame insufficientData title="数据不足图表" />
        <ChartFrame loading title="加载中图表" />
      </>,
    )

    expect(screen.getByRole('group', { name: '7 天经营趋势' })).toHaveAccessibleDescription(
      '近 7 天成交金额走势',
    )
    expect(screen.getByText('最近 7 天')).toBeVisible()
    expect(screen.getByRole('img', { name: '7 天经营趋势图' })).toHaveAttribute(
      'aria-description',
      '展示每日成交金额',
    )
    expect(screen.getByRole('heading', { name: '暂无图表数据' })).toBeVisible()
    expect(screen.getByRole('alert')).toHaveTextContent('趋势数据加载失败')
    expect(screen.getByText('当前数据不足以形成趋势或对比')).toBeVisible()
    expect(screen.getByText('图表加载中')).toBeVisible()
    expect(onReady).toHaveBeenCalledTimes(1)
  })
})
