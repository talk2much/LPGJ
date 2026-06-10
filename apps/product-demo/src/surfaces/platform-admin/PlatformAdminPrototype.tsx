import type * as React from 'react'

import {
  AlbumSummaryPanel,
  AnalyticsPageTemplate,
  AuditDecisionDialog,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  ChartFrame,
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  EChartsChart,
  EntityTableShell,
  ListPageTemplate,
  MetricStrip,
  SettingsPageTemplate,
  StatusBadge,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  WorkbenchShell,
} from '@lpgj/lp-design'

import type { DemoAction, PlatformManagementState } from '../../demo-runtime/types'
import { platformOperationsTrendOption } from '../../fixtures/chart-fixtures'

type PlatformViewKey =
  | 'operations'
  | 'merchants'
  | 'experts'
  | 'sales'
  | 'financial'
  | 'risk'
  | 'settings'
  | 'task-scheduling'

type PlatformNavItem = {
  key: Exclude<PlatformViewKey, 'task-scheduling'>
  label: string
  path: string
}

type PlatformAdminPrototypeProps = {
  dispatch: React.Dispatch<DemoAction>
  navigate: (path: string) => void
  path: string
  state: PlatformManagementState
}

const platformNavItems: PlatformNavItem[] = [
  { key: 'operations', label: '运营大盘', path: '/platform/operations' },
  { key: 'merchants', label: '商户管理', path: '/platform/merchants' },
  { key: 'experts', label: '专家管理', path: '/platform/experts' },
  { key: 'sales', label: '销售管理', path: '/platform/sales' },
  { key: 'financial', label: '财务审核', path: '/platform/financial-audit' },
  { key: 'risk', label: '风控中心', path: '/platform/risk' },
  { key: 'settings', label: '系统设置', path: '/platform/settings' },
]

function resolvePlatformView(path: string): PlatformViewKey {
  if (path.includes('/task-scheduling')) return 'task-scheduling'
  if (path.includes('/merchants')) return 'merchants'
  if (path.includes('/experts')) return 'experts'
  if (path.includes('/sales')) return 'sales'
  if (path.includes('/financial-audit')) return 'financial'
  if (path.includes('/risk')) return 'risk'
  if (path.includes('/settings')) return 'settings'

  return 'operations'
}

function PlatformAdminPrototype({ dispatch, navigate, path, state }: PlatformAdminPrototypeProps) {
  const activeView = resolvePlatformView(path)
  const navKey = activeView === 'task-scheduling' ? 'operations' : activeView
  const activeLabel =
    activeView === 'task-scheduling'
      ? '任务调度台'
      : (platformNavItems.find((item) => item.key === activeView)?.label ?? '运营大盘')

  return (
    <WorkbenchShell
      breadcrumb={<span>Product Demo / 平台 Web 管理 / {activeLabel}</span>}
      feedback={<PlatformFeedback state={state} />}
      header={<PlatformHeader navigate={navigate} />}
      sidebar={<PlatformSidebar activeKey={navKey} navigate={navigate} />}
    >
      {activeView === 'operations' ? (
        <OperationsDashboard navigate={navigate} state={state} />
      ) : null}
      {activeView === 'merchants' ? <MerchantManagement /> : null}
      {activeView === 'experts' ? <ExpertManagement /> : null}
      {activeView === 'sales' ? <SalesManagement /> : null}
      {activeView === 'financial' ? <FinancialAudit dispatch={dispatch} state={state} /> : null}
      {activeView === 'risk' ? <RiskCenter dispatch={dispatch} state={state} /> : null}
      {activeView === 'settings' ? <SystemSettings dispatch={dispatch} state={state} /> : null}
      {activeView === 'task-scheduling' ? (
        <TaskScheduling dispatch={dispatch} state={state} />
      ) : null}
    </WorkbenchShell>
  )
}

function PlatformHeader({ navigate }: { navigate: (path: string) => void }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <p className="text-xs text-muted-foreground">旅拍管家</p>
        <p className="text-base font-semibold">平台 Web 管理</p>
      </div>
      <div className="flex items-center gap-2">
        <StatusBadge label="平台管理员" tone="info" />
        <Button onClick={() => navigate('/')} variant="outline">
          返回 Demo 首页
        </Button>
      </div>
    </div>
  )
}

function PlatformSidebar({
  activeKey,
  navigate,
}: {
  activeKey: PlatformNavItem['key']
  navigate: (path: string) => void
}) {
  return (
    <div className="flex h-full flex-col gap-4 p-4">
      <div>
        <p className="text-sm font-semibold">平台运营后台</p>
        <p className="mt-1 text-xs text-muted-foreground">治理 · 审核 · 风控</p>
      </div>
      <nav aria-label="平台 Web 管理一级导航" className="space-y-1">
        {platformNavItems.map((item) => (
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

function PlatformFeedback({ state }: { state: PlatformManagementState }) {
  if (state.scheduleNotice) return <span>{state.scheduleNotice}</span>
  if (state.configDirty) return <span>系统设置有未保存变更。</span>

  return <span>当前为平台管理本地原型；财务、风控和调度动作不会写入真实系统。</span>
}

function OperationsDashboard({
  navigate,
  state,
}: {
  navigate: (path: string) => void
  state: PlatformManagementState
}) {
  return (
    <AnalyticsPageTemplate
      charts={
        <div className="grid gap-4 xl:grid-cols-[minmax(0,1.35fr)_minmax(20rem,0.65fr)]">
          <ChartFrame
            description="展示 GMV、活跃商户和积压任务的本地演示趋势。"
            timeRange="最近 7 天"
            title="平台运营趋势"
          >
            <EChartsChart
              description="组合图展示平台 GMV、活跃商户和积压任务趋势。"
              label="平台 GMV、活跃商户和积压任务趋势图"
              option={platformOperationsTrendOption}
            />
          </ChartFrame>
          <EntityTableShell
            table={
              <div className="grid gap-3">
                <button
                  className="rounded-md border p-4 text-left hover:bg-muted/50"
                  onClick={() => navigate('/platform/task-scheduling')}
                  type="button"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium">华东修图任务积压 18 单</span>
                    <StatusBadge label="需调度" tone="warning" />
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    当前专家：{state.activeTaskExpert}；点击进入任务调度台。
                  </p>
                </button>
                <button
                  className="rounded-md border p-4 text-left hover:bg-muted/50"
                  onClick={() => navigate('/platform/financial-audit')}
                  type="button"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium">提现审核等待 2 笔</span>
                    <StatusBadge label="待审核" tone="info" />
                  </div>
                </button>
              </div>
            }
            title="积压任务"
          />
        </div>
      }
      description="平台 GMV、活跃商户、专家产能、积压任务和异常告警集中监控。"
      insights={
        <AlbumSummaryPanel
          stats={[
            { id: 'merchant-upload', label: '上传失败率升高', value: '3 家' },
            { id: 'expert-timeout', label: '专家交付超时', value: '1 个' },
            { id: 'withdraw', label: '提现资料缺失', value: '2 笔' },
          ]}
          statusLabel="异常告警"
          title="异常告警"
        />
      }
      metrics={
        <MetricStrip
          metrics={[
            { id: 'gmv', label: 'GMV', value: '¥2,846,000', trend: '本月 +12%' },
            { id: 'merchant', label: '活跃商户', value: '126', unit: '家' },
            { id: 'expert', label: '活跃专家', value: '342', unit: '位' },
            { id: 'withdraw', label: '待审核提现', value: state.withdrawals.length, unit: '笔' },
          ]}
        />
      }
      title="运营大盘"
    />
  )
}

function MerchantManagement() {
  return (
    <PlatformEntityList
      description="筛选商户、查看经营状态、冻结异常商户或恢复服务。"
      headings={['商户', '城市', '状态', '操作']}
      rows={[
        ['丽江云上旅拍', '丽江', '正常', '冻结商户'],
        ['大理海岸影像', '大理', '观察中', '查看详情'],
        ['香格里拉印象', '迪庆', '正常', '冻结商户'],
      ]}
      title="商户管理"
    />
  )
}

function ExpertManagement() {
  return (
    <PlatformEntityList
      description="查看专家负载、质量评分和启停用状态。"
      headings={['专家', '专长', '负载', '操作']}
      rows={[
        ['王工', '婚纱精修', '86%', '停用'],
        ['张衡修图师', '风光调色', '42%', '启用'],
        ['陈老师', '亲子写真', '68%', '查看详情'],
      ]}
      title="专家管理"
    />
  )
}

function SalesManagement() {
  return (
    <PlatformEntityList
      description="销售线索、商机阶段、分配和跟进结果。"
      headings={['线索', '阶段', '负责人', '操作']}
      rows={[
        ['西南旅拍连锁', '合同确认', '苏经理', '分配'],
        ['城市写真工作室', '方案沟通', '关经理', '跟进'],
        ['海岛摄影集合店', '试用中', '李经理', '查看商机'],
      ]}
      title="销售管理"
    />
  )
}

function FinancialAudit({
  dispatch,
  state,
}: {
  dispatch: React.Dispatch<DemoAction>
  state: PlatformManagementState
}) {
  const selectedWithdrawal = state.withdrawals.find(
    (withdrawal) => withdrawal.id === state.selectedWithdrawalId,
  )

  return (
    <ListPageTemplate
      content={
        <>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>申请单</TableHead>
                <TableHead>商户</TableHead>
                <TableHead>金额</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>备注</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {state.withdrawals.map((withdrawal) => (
                <TableRow key={withdrawal.id}>
                  <TableCell className="font-medium">{withdrawal.id}</TableCell>
                  <TableCell>{withdrawal.applicant}</TableCell>
                  <TableCell>{withdrawal.amount}</TableCell>
                  <TableCell>
                    <StatusBadge
                      label={withdrawal.status}
                      tone={
                        withdrawal.status === '已拒绝'
                          ? 'danger'
                          : withdrawal.status === '已通过'
                            ? 'success'
                            : 'warning'
                      }
                    />
                  </TableCell>
                  <TableCell>{withdrawal.reason ?? '待平台处理'}</TableCell>
                  <TableCell>
                    <Button
                      disabled={withdrawal.status !== '待审核'}
                      onClick={() =>
                        dispatch({ type: 'select-withdrawal', withdrawalId: withdrawal.id })
                      }
                      size="sm"
                      variant="outline"
                    >
                      审核提现 {withdrawal.id}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <AuditDecisionDialog
            decisions={[
              { label: '通过', value: 'approve' },
              { description: '拒绝后需填写原因', label: '拒绝', value: 'reject' },
            ]}
            onDecisionChange={(decision) =>
              dispatch({
                decision: decision === 'approve' || decision === 'reject' ? decision : '',
                type: 'set-withdrawal-decision',
              })
            }
            onOpenChange={(open) => {
              if (!open) dispatch({ type: 'select-withdrawal', withdrawalId: undefined })
            }}
            onReasonChange={(reason) => dispatch({ reason, type: 'set-withdrawal-reason' })}
            onSubmit={() => {
              if (!selectedWithdrawal) return
              if (state.withdrawalDecision === 'approve') {
                dispatch({ type: 'approve-withdrawal', withdrawalId: selectedWithdrawal.id })
                return
              }
              dispatch({
                reason: state.withdrawalReason,
                type: 'reject-withdrawal',
                withdrawalId: selectedWithdrawal.id,
              })
            }}
            open={Boolean(selectedWithdrawal)}
            reason={state.withdrawalReason}
            reasonRequired={state.withdrawalDecision === 'reject'}
            selectedDecision={state.withdrawalDecision}
            subject={
              selectedWithdrawal
                ? `${selectedWithdrawal.applicant} · ${selectedWithdrawal.id} · ${selectedWithdrawal.amount}`
                : ''
            }
            submitLabel="提交审核结果"
            title="审核提现申请"
          />
        </>
      }
      description="提现审核列表和审核弹窗；拒绝必须填写原因。"
      title="财务审核"
    />
  )
}

function RiskCenter({
  dispatch,
  state,
}: {
  dispatch: React.Dispatch<DemoAction>
  state: PlatformManagementState
}) {
  return (
    <ListPageTemplate
      content={
        <>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>风险事项</TableHead>
                <TableHead>等级</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {['商户交付延迟', '专家质量波动', '提现资料异常'].map((risk) => (
                <TableRow key={risk}>
                  <TableCell className="font-medium">{risk}</TableCell>
                  <TableCell>
                    <StatusBadge label="需处理" tone="warning" />
                  </TableCell>
                  <TableCell>
                    <Button
                      onClick={() => dispatch({ type: 'toggle-risk-drawer', open: true })}
                      size="sm"
                      variant="outline"
                    >
                      查看风险详情
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Drawer
            onOpenChange={(open) => dispatch({ type: 'toggle-risk-drawer', open })}
            open={state.riskDrawerOpen}
          >
            <DrawerContent side="right">
              <DrawerHeader>
                <DrawerTitle>风险详情</DrawerTitle>
                <DrawerDescription>
                  商户近期出现交付延迟和客户投诉叠加，需要平台运营介入并记录处理结论。
                </DrawerDescription>
              </DrawerHeader>
              <DrawerFooter>
                <Button>登记处理结果</Button>
                <Button
                  onClick={() => dispatch({ type: 'toggle-risk-drawer', open: false })}
                  variant="outline"
                >
                  关闭
                </Button>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </>
      }
      description="客诉列表、风险预警、处理弹窗和风险详情抽屉。"
      title="风控中心"
    />
  )
}

function SystemSettings({
  dispatch,
  state,
}: {
  dispatch: React.Dispatch<DemoAction>
  state: PlatformManagementState
}) {
  return (
    <SettingsPageTemplate
      actionBar={
        <div className="flex gap-2">
          <Button
            disabled={!state.configDirty}
            onClick={() => dispatch({ type: 'save-platform-config' })}
          >
            保存配置
          </Button>
          <Button onClick={() => dispatch({ type: 'reset-demo' })} variant="outline">
            重置
          </Button>
        </div>
      }
      content={
        <div className="grid gap-4 xl:grid-cols-2">
          {['审核规则', '提现阈值', '风控等级', '通知模板'].map((group) => (
            <button
              className="rounded-md border bg-background p-4 text-left hover:bg-muted/50"
              key={group}
              onClick={() => dispatch({ type: 'mark-platform-config-dirty' })}
              type="button"
            >
              <p className="font-medium">{group}</p>
              <p className="mt-2 text-sm text-muted-foreground">点击模拟配置修改。</p>
            </button>
          ))}
        </div>
      }
      description="平台配置分组、保存、重置和未保存提醒。"
      dirty={state.configDirty}
      title="系统设置"
    />
  )
}

function TaskScheduling({
  dispatch,
  state,
}: {
  dispatch: React.Dispatch<DemoAction>
  state: PlatformManagementState
}) {
  return (
    <AnalyticsPageTemplate
      charts={
        <Card className="rounded-md">
          <CardHeader>
            <CardTitle>华东修图积压任务</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <MetricStrip
              metrics={[
                { id: 'expert', label: '当前专家', value: state.activeTaskExpert },
                { id: 'backlog', label: '积压任务', value: 18, unit: '单' },
                { id: 'timeout', label: '预计超时', value: 6, unit: '单' },
              ]}
            />
            <div className="flex flex-wrap gap-2">
              <Button
                onClick={() => dispatch({ type: 'swap-task-expert', expertName: '张衡修图师' })}
              >
                更换专家
              </Button>
              <Button onClick={() => dispatch({ type: 'reschedule-task' })} variant="outline">
                重新调度
              </Button>
              <Button
                onClick={() => dispatch({ type: 'force-complete-task' })}
                variant="destructive"
              >
                强制完成确认
              </Button>
            </div>
          </CardContent>
        </Card>
      }
      description="演示更换专家、重新调度和强制完成确认。"
      title="任务调度台"
    />
  )
}

function PlatformEntityList({
  description,
  headings,
  rows,
  title,
}: {
  description: string
  headings: string[]
  rows: string[][]
  title: string
}) {
  return (
    <ListPageTemplate
      content={
        <Table>
          <TableHeader>
            <TableRow>
              {headings.map((heading) => (
                <TableHead key={heading}>{heading}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.join('-')}>
                {row.map((cell, index) => (
                  <TableCell key={cell}>
                    {index === row.length - 1 ? (
                      <Button size="sm" variant="outline">
                        {cell}
                      </Button>
                    ) : (
                      cell
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      }
      description={description}
      filters={
        <div className="flex flex-wrap gap-2">
          {['全部', '正常', '观察中', '异常'].map((filter) => (
            <Button key={filter} size="sm" variant={filter === '全部' ? 'default' : 'outline'}>
              {filter}
            </Button>
          ))}
        </div>
      }
      title={title}
    />
  )
}

export { PlatformAdminPrototype }
