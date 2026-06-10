import type * as React from 'react'

import {
  AlbumSummaryPanel,
  AnalyticsPageTemplate,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  ChartFrame,
  EChartsChart,
  EntityTableShell,
  FixedActionBar,
  FunnelInsight,
  ListPageTemplate,
  MetricStrip,
  PhotoAssetGrid,
  PipelineProgress,
  SettingsPageTemplate,
  StatusBadge,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  UploadDropzone,
  WorkbenchShell,
} from '@lpgj/lp-design'

import type { DemoAction, MerchantWorkspaceState } from '../../demo-runtime/types'
import {
  merchantAddOnFunnelOption,
  merchantOverviewTrendOption,
  merchantRoiRevenueTrendOption,
} from '../../fixtures/chart-fixtures'

type MerchantViewKey =
  | 'overview'
  | 'orders'
  | 'order-detail'
  | 'sales'
  | 'analytics'
  | 'production'
  | 'after-sales'
  | 'finance'
  | 'settings'

type MerchantNavItem = {
  key: MerchantViewKey
  label: string
  path: string
}

type MerchantWorkspacePrototypeProps = {
  dispatch: React.Dispatch<DemoAction>
  navigate: (path: string) => void
  path: string
  state: MerchantWorkspaceState
}

const merchantNavItems: MerchantNavItem[] = [
  { key: 'overview', label: '概览', path: '/merchant/overview' },
  { key: 'orders', label: '订单中心', path: '/merchant/orders' },
  { key: 'sales', label: '售卖管理', path: '/merchant/sales-management' },
  { key: 'analytics', label: '经营分析', path: '/merchant/analytics' },
  { key: 'production', label: '生产工单', path: '/merchant/production-orders' },
  { key: 'after-sales', label: '售后与返修', path: '/merchant/after-sales' },
  { key: 'finance', label: '财务结算', path: '/merchant/finance' },
  { key: 'settings', label: '设置', path: '/merchant/settings' },
]

function resolveMerchantView(path: string): MerchantViewKey {
  if (path.includes('/orders/') || path.endsWith('/orders/order-lijiang-001')) return 'order-detail'
  if (path.includes('/orders')) return 'orders'
  if (path.includes('/sales-management')) return 'sales'
  if (path.includes('/analytics')) return 'analytics'
  if (path.includes('/production-orders')) return 'production'
  if (path.includes('/after-sales')) return 'after-sales'
  if (path.includes('/finance')) return 'finance'
  if (path.includes('/settings')) return 'settings'

  return 'overview'
}

function MerchantWorkspacePrototype({
  dispatch,
  navigate,
  path,
  state,
}: MerchantWorkspacePrototypeProps) {
  const activeView = resolveMerchantView(path)
  const navKey = activeView === 'order-detail' ? 'orders' : activeView
  const activeLabel =
    activeView === 'order-detail'
      ? '订单详情'
      : (merchantNavItems.find((item) => item.key === activeView)?.label ?? '概览')

  return (
    <WorkbenchShell
      breadcrumb={<span>Product Demo / 商家工作台 / {activeLabel}</span>}
      feedback={<MerchantFeedback state={state} />}
      header={<MerchantHeader navigate={navigate} />}
      sidebar={<MerchantSidebar activeKey={navKey} navigate={navigate} />}
    >
      {activeView === 'overview' ? <MerchantOverview navigate={navigate} state={state} /> : null}
      {activeView === 'orders' ? <MerchantOrders navigate={navigate} state={state} /> : null}
      {activeView === 'order-detail' ? (
        <MerchantOrderDetail dispatch={dispatch} state={state} />
      ) : null}
      {activeView === 'sales' ? <MerchantSales dispatch={dispatch} state={state} /> : null}
      {activeView === 'analytics' ? <MerchantAnalytics state={state} /> : null}
      {activeView === 'production' ? <MerchantProduction state={state} /> : null}
      {activeView === 'after-sales' ? <MerchantAfterSales /> : null}
      {activeView === 'finance' ? <MerchantFinance /> : null}
      {activeView === 'settings' ? <MerchantSettings dispatch={dispatch} state={state} /> : null}
    </WorkbenchShell>
  )
}

function MerchantHeader({ navigate }: { navigate: (path: string) => void }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <p className="text-xs text-muted-foreground">旅拍管家</p>
        <p className="text-base font-semibold">商家工作台</p>
      </div>
      <div className="flex items-center gap-2">
        <StatusBadge label="演示数据" tone="info" />
        <Button onClick={() => navigate('/')} variant="outline">
          返回 Demo 首页
        </Button>
      </div>
    </div>
  )
}

function MerchantSidebar({
  activeKey,
  navigate,
}: {
  activeKey: MerchantViewKey
  navigate: (path: string) => void
}) {
  return (
    <div className="flex h-full flex-col gap-4 p-4">
      <div>
        <p className="text-sm font-semibold">丽江云上旅拍</p>
        <p className="mt-1 text-xs text-muted-foreground">生产 · 销售 · 管理</p>
      </div>
      <nav aria-label="商家工作台一级导航" className="space-y-1">
        {merchantNavItems.map((item) => (
          <button
            className={`w-full rounded-md px-3 py-2 text-left text-sm transition-colors ${
              activeKey === item.key
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            }`}
            key={item.key}
            onClick={() => navigate(item.path)}
            type="button"
          >
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  )
}

function MerchantFeedback({ state }: { state: MerchantWorkspaceState }) {
  const remaining = state.order.requiredMasterCandidates - state.selectedCandidateIds.length

  if (state.phase === 'production') {
    return <span>生产已启动；双管线进度已同步到生产工单。</span>
  }

  if (remaining > 0) {
    return (
      <span>
        订单 {state.order.id} 还需选择 {remaining} 张大师候选。
      </span>
    )
  }

  return <span>候选数量满足启动条件，可发起标准精修与大师精修双管线。</span>
}

function MerchantOverview({
  navigate,
  state,
}: {
  navigate: (path: string) => void
  state: MerchantWorkspaceState
}) {
  return (
    <AnalyticsPageTemplate
      charts={
        <ChartFrame
          description="以本地演示数据展示最近 7 天门店成交金额，辅助判断经营趋势。"
          timeRange="最近 7 天"
          title="7 天经营趋势"
        >
          <EChartsChart
            description="柱状图展示 D1 到 D7 每日成交金额。"
            label="商家工作台 7 天经营趋势图"
            option={merchantOverviewTrendOption}
          />
        </ChartFrame>
      }
      description="门店经营、生产待办、二销表现和通知统一汇总。"
      details={
        <div className="space-y-3">
          <h2 className="text-base font-semibold">待处理任务</h2>
          {['3 个订单待上传底片', '2 个大师候选不足', '4 个相册待发布'].map((task) => (
            <div className="flex items-center justify-between rounded-md border p-3" key={task}>
              <span className="text-sm">{task}</span>
              <StatusBadge label="待处理" tone="warning" />
            </div>
          ))}
        </div>
      }
      insights={
        <div className="space-y-4">
          <AlbumSummaryPanel
            stats={[
              { id: 'package', label: '高价套餐', value: '6 单' },
              { id: 'retouch', label: '加修照片', value: '86 张' },
              { id: 'campaign', label: '活动转化', value: '21%' },
            ]}
            statusLabel="二销摘要"
            title="二销摘要"
          />
          <Card className="rounded-md">
            <CardHeader>
              <CardTitle>快捷入口</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-2">
              <Button onClick={() => navigate('/merchant/orders')} variant="outline">
                查看订单中心
              </Button>
              <Button onClick={() => navigate('/merchant/sales-management')} variant="outline">
                调整售卖策略
              </Button>
              <Button onClick={() => navigate('/merchant/analytics')} variant="outline">
                查看经营分析
              </Button>
            </CardContent>
          </Card>
        </div>
      }
      metrics={
        <MetricStrip
          metrics={[
            { id: 'gmv', label: '今日成交', value: '¥42,860', trend: '较昨日 +18%' },
            {
              id: 'todo',
              label: '待处理任务',
              value: '9',
              unit: '项',
              trend: '上传 / 质检 / 售后',
            },
            { id: 'album', label: '相册转化率', value: '38%', trend: '7 天稳定提升' },
            {
              id: 'revenue',
              label: '二销收入',
              value: `¥${state.analytics.addOnRevenue.toLocaleString('zh-CN')}`,
              trend: `ROI ${state.analytics.roi}`,
            },
          ]}
        />
      }
      title="商家工作台概览"
    />
  )
}

function MerchantOrders({
  navigate,
  state,
}: {
  navigate: (path: string) => void
  state: MerchantWorkspaceState
}) {
  return (
    <ListPageTemplate
      content={
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>订单</TableHead>
              <TableHead>客户</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>底片</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="font-medium">{state.order.title}</TableCell>
              <TableCell>{state.order.customerName}</TableCell>
              <TableCell>
                <StatusBadge label={state.order.status} tone="warning" />
              </TableCell>
              <TableCell>待上传底片 {state.order.plannedRawCount} 张</TableCell>
              <TableCell>
                <Button
                  onClick={() => navigate('/merchant/orders/order-lijiang-001')}
                  size="sm"
                  variant="outline"
                >
                  查看订单详情 {state.order.title}
                </Button>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">大理海岸旅拍</TableCell>
              <TableCell>赵先生</TableCell>
              <TableCell>
                <StatusBadge label="修图中" tone="info" />
              </TableCell>
              <TableCell>已上传 36 张</TableCell>
              <TableCell>
                <Button disabled size="sm" variant="outline">
                  查看详情
                </Button>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      }
      description="高密度查看订单状态、素材进度、生产分流和交付风险。"
      filters={
        <div className="flex flex-wrap gap-2">
          {['全部', '待上传', '待生产', '修图中', '待交付', '售后中'].map((filter) => (
            <Button key={filter} size="sm" variant={filter === '待生产' ? 'default' : 'outline'}>
              {filter}
            </Button>
          ))}
        </div>
      }
      title="订单中心"
    />
  )
}

function MerchantOrderDetail({
  dispatch,
  state,
}: {
  dispatch: React.Dispatch<DemoAction>
  state: MerchantWorkspaceState
}) {
  const remainingCandidates =
    state.order.requiredMasterCandidates - state.selectedCandidateIds.length
  const canLaunchProduction = remainingCandidates <= 0

  return (
    <div className="space-y-4">
      <AnalyticsPageTemplate
        charts={
          <div className="space-y-4">
            <UploadDropzone
              items={state.uploads.map((item) => ({
                error: item.error,
                id: item.id,
                name: item.name,
                progress: item.progress,
                statusLabel: item.status === 'uploaded' ? '已上传' : '上传失败',
              }))}
              onRetryItem={(item) => dispatch({ type: 'retry-upload', uploadId: item.id })}
            />
            <PhotoAssetGrid
              assets={state.photos.map((photo) => ({
                assetTypeLabel: photo.name,
                id: photo.id,
                meta: `热度 ${photo.heat}`,
                selected: state.selectedCandidateIds.includes(photo.id),
                statusLabel: photo.assetTypeLabel,
                thumbnailAlt: `${photo.name} 预览`,
                thumbnailSrc: photo.thumbnailSrc,
              }))}
              onSelectPhoto={(photo) => dispatch({ type: 'toggle-candidate', photoId: photo.id })}
            />
          </div>
        }
        description="展示基础信息、底片上传、候选分流、双管线进度和相册入口。"
        insights={
          <Card className="rounded-md">
            <CardHeader>
              <CardTitle>启动条件</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {remainingCandidates > 0 ? (
                <p className="rounded-md border p-3 text-sm text-muted-foreground">
                  还需选择 {remainingCandidates} 张大师候选
                </p>
              ) : (
                <p className="rounded-md border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-700">
                  候选满足，可启动生产
                </p>
              )}
              <Button
                disabled={!canLaunchProduction || state.phase === 'production'}
                onClick={() => dispatch({ type: 'launch-production' })}
              >
                启动生产
              </Button>
              {state.phase === 'production' ? (
                <div className="rounded-md border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-700">
                  <p>生产已启动</p>
                  <p className="mt-1">双管线进度已同步到生产工单</p>
                </div>
              ) : null}
            </CardContent>
          </Card>
        }
        metrics={
          <MetricStrip
            metrics={[
              { id: 'raw', label: '计划底片', value: state.order.plannedRawCount, unit: '张' },
              { id: 'uploaded', label: '上传成功', value: 2, unit: '张' },
              {
                id: 'candidate',
                label: '大师候选',
                value: state.selectedCandidateIds.length,
                unit: '张',
              },
              { id: 'album', label: '相册', value: state.order.albumName, trend: '待发布' },
            ]}
          />
        }
        title={`订单详情：${state.order.title}`}
      />
      <div className="grid gap-4 xl:grid-cols-2">
        <PipelineProgress
          nodes={[
            { id: 'standard-1', label: '标准精修分配', statusLabel: '已排队', tone: 'info' },
            {
              id: 'standard-2',
              label: '标准精修交付',
              statusLabel: state.phase === 'production' ? '处理中' : '待启动',
              tone: state.phase === 'production' ? 'warning' : 'neutral',
            },
          ]}
          title="标准精修管线"
        />
        <PipelineProgress
          nodes={[
            { id: 'master-1', label: '大师候选确认', statusLabel: '待确认', tone: 'warning' },
            {
              id: 'master-2',
              label: '大师精修交付',
              statusLabel: state.phase === 'production' ? '处理中' : '待启动',
              tone: state.phase === 'production' ? 'warning' : 'neutral',
            },
          ]}
          title="大师精修管线"
        />
      </div>
    </div>
  )
}

function MerchantSales({
  dispatch,
  state,
}: {
  dispatch: React.Dispatch<DemoAction>
  state: MerchantWorkspaceState
}) {
  return (
    <SettingsPageTemplate
      actionBar={
        <FixedActionBar
          primaryAction={{
            disabled: !state.salesDirty,
            label: '保存售卖策略',
            onClick: () => dispatch({ type: 'save-sales-strategy' }),
          }}
          summary={state.salesDirty ? '售卖策略有未保存变更' : '售卖策略已同步'}
        />
      }
      content={
        <div className="space-y-4 pb-20">
          <div className="grid gap-4 xl:grid-cols-3">
            <AlbumSummaryPanel
              stats={[
                { id: 'base', label: '基础套餐', value: '¥399' },
                { id: 'premium', label: '高阶精修', value: '¥899' },
                { id: 'family', label: '家庭相册', value: '¥1,299' },
              ]}
              statusLabel="套餐"
              title="套餐"
            />
            <AlbumSummaryPanel
              stats={[
                { id: 'extra', label: '加修单张', value: '¥39' },
                { id: 'master', label: '大师精修', value: '¥129' },
                { id: 'album', label: '相册加购', value: '¥299' },
              ]}
              statusLabel="定价"
              title="二销定价"
            />
            <AlbumSummaryPanel
              stats={[
                { id: 'season', label: '毕业季', value: '9 折' },
                { id: 'discount', label: '加购满减', value: '满 299' },
                { id: 'push', label: '收藏提醒', value: '开启' },
              ]}
              statusLabel="营销"
              title="营销活动"
            />
          </div>
          <Card className="rounded-md">
            <CardHeader>
              <CardTitle>策略模拟</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-3">
              {['提升大师精修价格', '降低首单相册门槛', '延长加购提醒窗口'].map((strategy) => (
                <button
                  className="rounded-md border p-4 text-left text-sm hover:bg-muted/50"
                  key={strategy}
                  onClick={() => dispatch({ type: 'mark-sales-dirty' })}
                  type="button"
                >
                  {strategy}
                  <span className="mt-2 block text-xs text-muted-foreground">
                    点击后进入未保存状态
                  </span>
                </button>
              ))}
            </CardContent>
          </Card>
        </div>
      }
      description="套餐、二销价格、营销活动和策略模拟集中配置。"
      title="售卖管理"
    />
  )
}

function MerchantAnalytics({ state }: { state: MerchantWorkspaceState }) {
  return (
    <AnalyticsPageTemplate
      charts={
        <div className="grid gap-4 xl:grid-cols-2">
          <ChartFrame
            description="从相册访问到加购、成交的本地演示漏斗。"
            timeRange="最近 7 天"
            title="二销转化漏斗图"
          >
            <EChartsChart
              description="漏斗图展示相册访问、加购转化和二销成交。"
              label="二销转化漏斗图"
              option={merchantAddOnFunnelOption}
            />
          </ChartFrame>
          <ChartFrame
            description="对比二销收入与 ROI 变化，辅助复盘套餐和素材策略。"
            timeRange="最近 7 天"
            title="ROI 与二销收入趋势"
          >
            <EChartsChart
              description="折线图展示二销收入与 ROI 的 7 天变化。"
              label="ROI 与二销收入趋势图"
              option={merchantRoiRevenueTrendOption}
            />
          </ChartFrame>
          <ChartFrame
            className="xl:col-span-2"
            description="照片热力仍使用设计系统照片网格展示，不下沉为图表组件业务逻辑。"
            title="照片热力墙"
          >
            <PhotoAssetGrid
              assets={state.photos.map((photo) => ({
                assetTypeLabel: photo.name,
                id: photo.id,
                meta: `热度 ${photo.heat}`,
                statusLabel: photo.statusLabel,
                thumbnailAlt: `${photo.name} 热力`,
                thumbnailSrc: photo.thumbnailSrc,
              }))}
            />
          </ChartFrame>
        </div>
      }
      description="二销漏斗、ROI、照片热力和相册排行辅助商家复盘。"
      details={
        <AlbumSummaryPanel
          stats={[
            { id: 'snow', label: '雪山旅拍精选相册', value: '¥8,640' },
            { id: 'coast', label: '大理海岸亲子相册', value: '¥6,210' },
            { id: 'wedding', label: '香格里拉婚纱相册', value: '¥5,780' },
          ]}
          statusLabel="相册排行"
          title="相册排行"
        />
      }
      insights={
        <FunnelInsight
          steps={[
            { id: 'visit', label: '相册访问', value: '1,286' },
            { id: 'cart', label: '加购转化', rate: '31%', value: '398' },
            { id: 'paid', label: '二销成交', rate: `ROI ${state.analytics.roi}`, value: '86' },
          ]}
          suggestions={[
            '雪山背景照片更容易触发二销',
            '大师精修候选不足会影响高价套餐',
            '相册首屏建议放置亲友合影',
          ]}
          title="洞察建议"
        />
      }
      metrics={
        <MetricStrip
          metrics={[
            { id: 'funnel', label: '相册访问', value: '1,286' },
            { id: 'cart', label: '加购转化', value: '31%' },
            { id: 'roi', label: 'ROI', value: state.analytics.roi },
            {
              id: 'available',
              label: '可选片资产',
              value: state.analytics.availableAssets,
              unit: '张',
            },
          ]}
        />
      }
      title="经营分析"
    />
  )
}

function MerchantProduction({ state }: { state: MerchantWorkspaceState }) {
  return (
    <AnalyticsPageTemplate
      charts={
        <PipelineProgress
          nodes={[
            {
              id: 'order',
              label: state.order.title,
              meta: '当前专家：标准精修组 / 大师精修组',
              statusLabel: state.phase === 'production' ? '双管线处理中' : '待启动',
              tone: state.phase === 'production' ? 'warning' : 'neutral',
            },
            { id: 'qa', label: '质检队列', statusLabel: '待接收', tone: 'neutral' },
            { id: 'delivery', label: '相册发布', statusLabel: '待交付', tone: 'neutral' },
          ]}
          title="订单生产链路"
        />
      }
      description="按生产阶段查看待分配、修图中、质检中和待交付工单。"
      metrics={
        <MetricStrip
          metrics={[
            { id: 'assign', label: '待分配', value: 4, unit: '单' },
            { id: 'retouch', label: '修图中', value: 8, unit: '单' },
            { id: 'qa', label: '质检中', value: 3, unit: '单' },
            { id: 'delivery', label: '待交付', value: 5, unit: '单' },
          ]}
        />
      }
      title="生产工单"
    />
  )
}

function MerchantAfterSales() {
  return (
    <ListPageTemplate
      actions={<Button variant="outline">创建返修单</Button>}
      content={
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>返修单</TableHead>
              <TableHead>原因</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[
              ['RF-8821', '色调偏冷', '待确认'],
              ['RF-8818', '缺少亲友合影', '处理中'],
              ['RF-8809', '交付延迟', '已关闭'],
            ].map(([id, reason, status]) => (
              <TableRow key={id}>
                <TableCell className="font-medium">{id}</TableCell>
                <TableCell>{reason}</TableCell>
                <TableCell>
                  <StatusBadge label={status} tone={status === '已关闭' ? 'success' : 'warning'} />
                </TableCell>
                <TableCell>
                  <Button size="sm" variant="outline">
                    标记客户已确认
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      }
      description="客诉、返修原因、处理状态和返修单创建。"
      title="售后与返修"
    />
  )
}

function MerchantFinance() {
  return (
    <AnalyticsPageTemplate
      charts={
        <EntityTableShell
          table={
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>批次</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  ['BATCH-0609', '待确认'],
                  ['BATCH-0608', '已结算'],
                  ['BATCH-0607', '差异复核'],
                ].map(([batch, status]) => (
                  <TableRow key={batch}>
                    <TableCell className="font-medium">{batch}</TableCell>
                    <TableCell>{status}</TableCell>
                    <TableCell>
                      <Button size="sm" variant="outline">
                        标记已确认
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          }
          title="结算批次"
        />
      }
      description="应收、待结算、对账差异和导出确认。"
      metrics={
        <MetricStrip
          metrics={[
            { id: 'receivable', label: '本月应收', value: '¥168,400' },
            { id: 'settle', label: '待结算', value: '¥42,800' },
            { id: 'diff', label: '对账差异', value: '2', unit: '笔' },
            { id: 'withdraw', label: '可提现', value: '¥28,640' },
          ]}
        />
      }
      title="财务结算"
    />
  )
}

function MerchantSettings({
  dispatch,
  state,
}: {
  dispatch: React.Dispatch<DemoAction>
  state: MerchantWorkspaceState
}) {
  return (
    <SettingsPageTemplate
      actionBar={
        <div className="flex gap-2">
          <Button
            disabled={!state.settingsDirty}
            onClick={() => dispatch({ type: 'save-merchant-settings' })}
          >
            保存设置
          </Button>
          <Button onClick={() => dispatch({ type: 'reset-demo' })} variant="outline">
            重置演示数据
          </Button>
        </div>
      }
      content={
        <div className="grid gap-4 xl:grid-cols-2">
          {['门店资料', '团队权限', '素材策略', '通知策略'].map((group) => (
            <button
              className="rounded-md border bg-background p-4 text-left hover:bg-muted/50"
              key={group}
              onClick={() => dispatch({ type: 'mark-merchant-settings-dirty' })}
              type="button"
            >
              <p className="font-medium">{group}</p>
              <p className="mt-2 text-sm text-muted-foreground">点击模拟修改配置。</p>
            </button>
          ))}
        </div>
      }
      description="门店资料、团队权限、素材策略和通知策略。"
      dirty={state.settingsDirty}
      title="商家设置"
    />
  )
}

export { MerchantWorkspacePrototype }
