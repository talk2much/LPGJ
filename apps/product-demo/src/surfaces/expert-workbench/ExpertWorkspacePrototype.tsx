import * as React from 'react'

import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Checkbox,
  ConfirmDialog,
  EmptyState,
  Separator,
  StatusBadge,
  Textarea,
  WorkbenchShell,
} from '@lpgj/lp-design'

import type { DemoAction, ExpertWorkspaceState } from '../../demo-runtime/types'
import { mockExperts, mockSuggestions } from '../../fixtures/platform-prototypes'

// ─── Inline icons ────────────────────────────────────────────────────────────

function ListIcon() {
  return (
    <svg className="size-4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M8 6h13" /><path d="M8 12h13" /><path d="M8 18h13" /><path d="M3 6h.01" /><path d="M3 12h.01" /><path d="M3 18h.01" />
    </svg>
  )
}

function HistoryIcon() {
  return (
    <svg className="size-4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l4 2" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg className="size-4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
    </svg>
  )
}

// ─── Constants ───────────────────────────────────────────────────────────────

const STATUS_LABEL_MAP: Record<string, string> = {
  '待认领': '待认领',
  '处理中': '处理中',
  '已完成': '已完成',
}

const VIEW_MODE_LABELS: Record<string, string> = {
  'original': '原图',
  'retouched': '精修',
  'compare': '对比',
}

type ExpertViewKey = 'task-list' | 'task-detail' | 'history-list' | 'history-detail'

type ExpertNavItem = {
  icon: React.ReactNode
  key: 'tasks' | 'history'
  label: string
  path: string
}

const expertNavItems: ExpertNavItem[] = [
  { icon: <ListIcon />, key: 'tasks', label: '任务队列', path: '/expert/tasks' },
  { icon: <HistoryIcon />, key: 'history', label: '历史记录', path: '/expert/history' },
]

// ─── View resolution ─────────────────────────────────────────────────────────

function resolveExpertView(path: string): ExpertViewKey {
  if (path.includes('/expert/tasks/')) return 'task-detail'
  if (path.includes('/expert/history/')) return 'history-detail'
  if (path.includes('/expert/history')) return 'history-list'
  return 'task-list'
}

function getTaskIdFromPath(path: string): string | undefined {
  const match = path.match(/\/expert\/(?:tasks|history)\/(.+)/)
  return match ? match[1] : undefined
}

function resolveSidebarKey(path: string): 'tasks' | 'history' {
  if (path.includes('/expert/history')) return 'history'
  return 'tasks'
}

// ─── Shell ───────────────────────────────────────────────────────────────────

type ExpertWorkspacePrototypeProps = {
  dispatch: React.Dispatch<DemoAction>
  navigate: (path: string) => void
  path: string
  state: ExpertWorkspaceState
}

function ExpertWorkspacePrototype({
  dispatch,
  navigate,
  path,
  state,
}: ExpertWorkspacePrototypeProps) {
  const activeView = resolveExpertView(path)
  const taskId = getTaskIdFromPath(path)
  const activeTask = taskId ? state.tasks.find((t) => t.id === taskId) : undefined
  const sidebarKey = resolveSidebarKey(path)

  const breadcrumbLabel = (() => {
    if ((activeView === 'task-detail' || activeView === 'history-detail') && activeTask) {
      return activeTask.albumName
    }
    return activeView === 'history-list' ? '历史记录' : '任务队列'
  })()

  return (
    <WorkbenchShell
      breadcrumb={<span>Product Demo / 专家工作台 / {breadcrumbLabel}</span>}
      feedback={
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>当前专家：王工</span>
          <Badge variant="outline">在线</Badge>
        </div>
      }
      header={<ExpertHeader />}
      sidebar={<ExpertSidebar activeKey={sidebarKey} navigate={navigate} />}
    >
      {activeView === 'task-list' ? (
        <ExpertTaskList dispatch={dispatch} navigate={navigate} state={state} />
      ) : null}
      {activeView === 'task-detail' && activeTask ? (
        <ExpertTaskDetail dispatch={dispatch} navigate={navigate} task={activeTask} readonly={false} />
      ) : null}
      {activeView === 'history-list' ? (
        <ExpertHistoryList navigate={navigate} state={state} />
      ) : null}
      {activeView === 'history-detail' && activeTask ? (
        <ExpertTaskDetail dispatch={dispatch} navigate={navigate} task={activeTask} readonly={true} />
      ) : null}
      {(activeView === 'task-detail' || activeView === 'history-detail') && !activeTask ? (
        <EmptyState
          actionLabel="返回任务队列"
          description="该任务可能已被删除或不存在。"
          onAction={() => navigate('/expert/tasks')}
          title="任务未找到"
        />
      ) : null}
    </WorkbenchShell>
  )
}

// ─── Sidebar ─────────────────────────────────────────────────────────────────

function ExpertSidebar({
  activeKey,
  navigate,
}: {
  activeKey: 'tasks' | 'history'
  navigate: (path: string) => void
}) {
  return (
    <div className="flex h-full flex-col gap-4 p-4">
      <div>
        <p className="text-sm font-semibold">王工</p>
        <p className="mt-1 text-xs text-muted-foreground">大师级修图专家</p>
      </div>
      <nav aria-label="专家工作台导航" className="space-y-1">
        {expertNavItems.map((item) => (
          <button
            className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm transition-colors ${
              activeKey === item.key
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            }`}
            key={item.key}
            onClick={() => navigate(item.path)}
            type="button"
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  )
}

// ─── Header ──────────────────────────────────────────────────────────────────

function ExpertHeader() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <p className="text-xs text-muted-foreground">旅拍管家</p>
        <p className="text-base font-semibold">专家工作台</p>
      </div>
    </div>
  )
}

// ─── Task List ───────────────────────────────────────────────────────────────

type ExpertTaskListProps = {
  dispatch: React.Dispatch<DemoAction>
  navigate: (path: string) => void
  state: ExpertWorkspaceState
}

function ExpertTaskList({ navigate, state }: ExpertTaskListProps) {
  const queueTasks = state.tasks.filter((t) => t.status !== '已完成')
  const pendingCount = queueTasks.filter((t) => t.status === '待认领').length
  const inProgressCount = queueTasks.filter((t) => t.status === '处理中').length

  return (
    <div className="space-y-6 p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="rounded-md">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">待认领</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{pendingCount}</p>
          </CardContent>
        </Card>
        <Card className="rounded-md">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">处理中</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{inProgressCount}</p>
          </CardContent>
        </Card>
      </div>

      <Separator />

      <section>
        <h2 className="mb-3 text-lg font-semibold">任务队列</h2>
        {queueTasks.length === 0 ? (
          <EmptyState description="当前没有待处理的任务。" title="暂无任务" />
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {queueTasks.map((task) => (
              <Card
                className="cursor-pointer rounded-md transition-shadow hover:shadow-md"
                key={task.id}
                onClick={() => navigate(`/expert/tasks/${task.id}`)}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <CardTitle className="truncate text-base">{task.albumName}</CardTitle>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {task.merchantName} · {task.customerName}
                      </p>
                    </div>
                    <StatusBadge label={STATUS_LABEL_MAP[task.status] ?? task.status} status={task.status} />
                  </div>
                </CardHeader>
                <CardContent className="text-xs text-muted-foreground">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <ClockIcon />
                      截止 {task.deadline}
                    </span>
                    <span>{task.photoCount} 张照片</span>
                  </div>
                  {task.merchantNotes ? (
                    <p className="mt-2 line-clamp-2 rounded bg-muted/50 px-2 py-1 text-xs">
                      商家备注：{task.merchantNotes}
                    </p>
                  ) : null}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

// ─── History List ────────────────────────────────────────────────────────────

type ExpertHistoryListProps = {
  navigate: (path: string) => void
  state: ExpertWorkspaceState
}

function ExpertHistoryList({ navigate, state }: ExpertHistoryListProps) {
  const completedTasks = state.tasks.filter((t) => t.status === '已完成')

  return (
    <div className="space-y-6 p-6">
      <section>
        <h2 className="mb-3 text-lg font-semibold">历史记录</h2>
        <p className="mb-4 text-sm text-muted-foreground">已完成的任务，用于复盘与质量追溯。</p>
        {completedTasks.length === 0 ? (
          <EmptyState description="暂无已完成的任务。" title="暂无记录" />
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {completedTasks.map((task) => (
              <Card
                className="cursor-pointer rounded-md transition-shadow hover:shadow-md"
                key={task.id}
                onClick={() => navigate(`/expert/history/${task.id}`)}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <CardTitle className="truncate text-base">{task.albumName}</CardTitle>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {task.merchantName} · {task.customerName}
                      </p>
                    </div>
                    <StatusBadge label="已完成" status="已完成" />
                  </div>
                </CardHeader>
                <CardContent className="text-xs text-muted-foreground">
                  <span>{task.photoCount} 张照片 · {task.versionHistory.length} 轮精修</span>
                  {task.instruction ? (
                    <p className="mt-2 line-clamp-1 rounded bg-muted/50 px-2 py-1 text-xs">
                      指令：{task.instruction}
                    </p>
                  ) : null}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

// ─── Task Detail ─────────────────────────────────────────────────────────────

type ExpertTaskDetailProps = {
  dispatch: React.Dispatch<DemoAction>
  navigate: (path: string) => void
  task: ExpertWorkspaceState['tasks'][number]
  readonly: boolean
}

function ExpertTaskDetail({ dispatch, navigate, task, readonly }: ExpertTaskDetailProps) {
  const [showResetConfirm, setShowResetConfirm] = React.useState(false)
  const [expandedVersions, setExpandedVersions] = React.useState<Set<number>>(new Set())

  const toggleVersionExpand = (version: number) => {
    setExpandedVersions((prev) => {
      const next = new Set(prev)
      if (next.has(version)) {
        next.delete(version)
      } else {
        next.add(version)
      }
      return next
    })
  }

  const handleBack = () => {
    dispatch({ type: 'back-to-expert-hall' })
    navigate(readonly ? '/expert/history' : '/expert/tasks')
  }

  const currentVersionNode = task.versionHistory[task.currentVersion]
  const canUndo = task.currentVersion > 0
  const canRedo = task.currentVersion < task.versionHistory.length - 1
  const isResultViewing = task.taskPhase === 'result-viewing'

  return (
    <div className="space-y-4 p-6 pb-24">
      {/* Top bar */}
      <div className="flex items-center gap-2">
        <Button onClick={handleBack} size="sm" variant="ghost">
          ← {readonly ? '返回历史记录' : '返回任务队列'}
        </Button>
        <StatusBadge label={STATUS_LABEL_MAP[task.status] ?? task.status} status={task.status} />
        {readonly ? <Badge variant="outline">只读</Badge> : null}
      </div>

      {/* Claim state — three-column layout with bottom claim button */}
      {!readonly && task.status === '待认领' ? (
        <>
          <div className="grid gap-4 lg:grid-cols-[220px_1fr_300px]">
            {/* ── LEFT: Task info + merchant notes ── */}
            <div className="space-y-3">
              <Card className="rounded-md">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">订单信息</CardTitle>
                </CardHeader>
                <CardContent className="space-y-1.5 text-xs">
                  <div><span className="text-muted-foreground">商家：</span>{task.merchantName}</div>
                  <div><span className="text-muted-foreground">客户：</span>{task.customerName}</div>
                  <div><span className="text-muted-foreground">相册：</span>{task.albumName}</div>
                  <div><span className="text-muted-foreground">照片：</span>{task.photoCount} 张</div>
                  <div>
                    <span className="text-muted-foreground">截止：</span>
                    <span className="flex items-center gap-1"><ClockIcon />{task.deadline}</span>
                  </div>
                </CardContent>
              </Card>

              {task.merchantNotes ? (
                <Card className="rounded-md border-amber-500/30 bg-amber-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">商家备注</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs leading-relaxed">{task.merchantNotes}</p>
                  </CardContent>
                </Card>
              ) : null}
            </div>

            {/* ── CENTER: Photo preview ── */}
            <Card className="rounded-md">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">照片预览 ({task.photos.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  {task.photos.map((photo) => (
                    <div className="overflow-hidden rounded-md border bg-muted" key={photo.id}>
                      <img alt={photo.name} className="h-32 w-full object-cover" src={photo.thumbnailSrc} />
                      <p className="px-2 py-1 text-xs text-muted-foreground">{photo.name}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* ── RIGHT: Claim guidance ── */}
            <Card className="rounded-md">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">任务认领</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-xs text-muted-foreground">
                <p>确认接单后将进入精修工作台，系统将自动识别场景并提供专家与优化建议。</p>
                <div className="rounded-md bg-muted/50 p-2.5 space-y-1">
                  <div><span className="font-medium">场景预估：</span>{task.recognizedScene}</div>
                  <div><span className="font-medium">可用专家：</span>{mockExperts.length} 位</div>
                  <div><span className="font-medium">当前状态：</span>待认领</div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Bottom claim button */}
          <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 px-4 py-3 shadow-lg backdrop-blur">
            <div className="mx-auto flex max-w-7xl items-center justify-center gap-2">
              <Button
                onClick={() => dispatch({ type: 'claim-expert-task', taskId: task.id })}
                size="lg"
              >
                认领任务，开始精修
              </Button>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Three-column layout */}
          <div className="grid gap-4 lg:grid-cols-[220px_1fr_300px]">
        {/* ── LEFT: Task info + merchant notes + version history ── */}
        <div className="space-y-3">
          <Card className="rounded-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">订单信息</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1.5 text-xs">
              <div><span className="text-muted-foreground">商家：</span>{task.merchantName}</div>
              <div><span className="text-muted-foreground">客户：</span>{task.customerName}</div>
              <div><span className="text-muted-foreground">相册：</span>{task.albumName}</div>
              <div><span className="text-muted-foreground">照片：</span>{task.photoCount} 张</div>
              <div>
                <span className="text-muted-foreground">截止：</span>
                <span className="flex items-center gap-1"><ClockIcon />{task.deadline}</span>
              </div>
            </CardContent>
          </Card>

          {task.merchantNotes ? (
            <Card className="rounded-md border-amber-500/30 bg-amber-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">商家备注</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs leading-relaxed">{task.merchantNotes}</p>
              </CardContent>
            </Card>
          ) : null}

          {/* Version history — master §6.3 */}
          <Card className="rounded-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">版本历史</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-1.5 text-xs">
                {task.versionHistory.map((node) => {
                  const isExpanded = expandedVersions.has(node.version)
                  const hasDetail = node.version > 0
                  const desc = (() => {
                    if (node.version === 0) return '用户上传原图'
                    if (node.maskData) {
                      const inst = node.maskInstruction ? ` · "${node.maskInstruction.length > 10 ? node.maskInstruction.slice(0, 10) + '…' : node.maskInstruction}"` : ''
                      return `局部精修${inst}`
                    }
                    const parts: string[] = []
                    if (node.selectedExpertIds && node.selectedExpertIds.length > 0) {
                      parts.push(node.selectedExpertIds.map((id) => mockExperts.find((e) => e.id === id)?.name ?? id).join('、'))
                    }
                    if (node.selectedSuggestionIds && node.selectedSuggestionIds.length > 0) {
                      parts.push(`${node.selectedSuggestionIds.length}项建议`)
                    }
                    if (node.customInstruction) {
                      const truncated = node.customInstruction.length > 12 ? node.customInstruction.slice(0, 12) + '…' : node.customInstruction
                      parts.push(`"${truncated}"`)
                    }
                    return parts.join(' · ') || '精修结果'
                  })()
                  return (
                    <li
                      className={`rounded px-2 py-1.5 ${
                        node.version === task.currentVersion
                          ? 'bg-primary/10 font-medium text-primary'
                          : 'text-muted-foreground'
                      }`}
                      key={node.version}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`size-2 rounded-full shrink-0 ${
                            node.version === task.currentVersion ? 'bg-primary' : 'bg-muted-foreground/30'
                          }`}
                        />
                        <span className="truncate">{node.label}</span>
                        {node.version === task.currentVersion ? (
                          <span className="text-[10px] text-primary shrink-0">当前</span>
                        ) : null}
                        {hasDetail ? (
                          <button
                            className="ml-auto shrink-0 text-muted-foreground hover:text-foreground transition-colors"
                            onClick={() => toggleVersionExpand(node.version)}
                            type="button"
                          >
                            <svg
                              className={`size-3 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                              fill="none"
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              viewBox="0 0 24 24"
                            >
                              <path d="m9 18 6-6-6-6" />
                            </svg>
                          </button>
                        ) : null}
                      </div>
                      {isExpanded ? (
                        <div className="mt-1.5 pl-4 space-y-1 text-[11px] text-muted-foreground">
                          {node.selectedExpertIds && node.selectedExpertIds.length > 0 ? (
                            <div>
                              <span className="font-medium">专家：</span>
                              {node.selectedExpertIds.map((id) => mockExperts.find((e) => e.id === id)?.name ?? id).join('、')}
                            </div>
                          ) : null}
                          {node.selectedSuggestionIds && node.selectedSuggestionIds.length > 0 ? (
                            <div>
                              <span className="font-medium">建议项：</span>
                              <ul className="mt-0.5 space-y-0.5">
                                {node.selectedSuggestionIds.map((sid) => {
                                  const sug = mockSuggestions.find((s) => s.id === sid)
                                  return sug ? (
                                    <li key={sid} className="pl-2">
                                      <span>{sug.name}</span>
                                      <span className="text-[10px] text-muted-foreground/70"> — {sug.reason}</span>
                                    </li>
                                  ) : null
                                })}
                              </ul>
                            </div>
                          ) : null}
                          {node.customInstruction ? (
                            <div>
                              <span className="font-medium">全局指令：</span>
                              {node.customInstruction}
                            </div>
                          ) : null}
                          {node.maskData ? (
                            <div>
                              <span className="font-medium">局部精修</span>
                              {node.maskInstruction ? <span> — {node.maskInstruction}</span> : null}
                            </div>
                          ) : null}
                        </div>
                      ) : (
                        <p className="mt-0.5 pl-4 text-[11px] text-muted-foreground truncate">{desc}</p>
                      )}
                    </li>
                  )
                })}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* ── CENTER: Canvas / photo preview + view mode ── */}
        <Card className="rounded-md">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-sm">照片预览 ({task.photos.length})</CardTitle>
              {/* View mode switcher — master §6.4.3 */}
              <div className="flex gap-1">
                {(['original', 'retouched', 'compare'] as const).map((mode) => (
                  <button
                    className={`rounded px-2 py-0.5 text-xs transition-colors ${
                      task.viewMode === mode
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:bg-muted'
                    }`}
                    disabled={readonly}
                    key={mode}
                    onClick={() => dispatch({ type: 'set-expert-view-mode', taskId: task.id, viewMode: mode })}
                    type="button"
                  >
                    {VIEW_MODE_LABELS[mode]}
                  </button>
                ))}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* View mode hint */}
            <p className="mb-3 text-xs text-muted-foreground">
              {task.viewMode === 'original' && '查看原始上传图'}
              {task.viewMode === 'retouched' && `查看当前精修结果 — ${currentVersionNode.label}`}
              {task.viewMode === 'compare' && '原图 ⇔ 精修图 并排对比'}
            </p>
            <div className={`grid gap-2 ${task.viewMode === 'compare' ? 'grid-cols-2' : 'grid-cols-2'}`}>
              {task.viewMode === 'compare' ? (
                <>
                  <div>
                    <p className="mb-1 text-[10px] text-muted-foreground">原图</p>
                    {task.photos.slice(0, 2).map((photo) => (
                      <div className="mb-2 overflow-hidden rounded-md border bg-muted" key={`orig-${photo.id}`}>
                        <img alt={photo.name} className="h-28 w-full object-cover opacity-80" src={photo.thumbnailSrc} />
                      </div>
                    ))}
                  </div>
                  <div>
                    <p className="mb-1 text-[10px] text-muted-foreground">精修</p>
                    {task.photos.slice(0, 2).map((photo) => (
                      <div className="mb-2 overflow-hidden rounded-md border border-primary/30 bg-muted" key={`ret-${photo.id}`}>
                        <img alt={photo.name} className="h-28 w-full object-cover saturate-110" src={photo.thumbnailSrc} />
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                task.photos.map((photo) => (
                  <div className="overflow-hidden rounded-md border bg-muted" key={photo.id}>
                    <img alt={photo.name} className="h-32 w-full object-cover" src={photo.thumbnailSrc} />
                    <p className="px-2 py-1 text-xs text-muted-foreground">{photo.name}</p>
                  </div>
                ))
              )}
            </div>
            {task.currentVersion > 0 && task.viewMode !== 'original' ? (
              <p className="mt-2 text-[10px] text-muted-foreground">
                Demo 模式 — 精修效果为模拟展示
              </p>
            ) : null}
            {/* Local mask entry — Demo 暂不支持 */}
            <div className="mt-3">
              <Button
                disabled
                size="sm"
                variant="outline"
                className="w-full"
              >
                绘制遮罩（局部优化）— Demo 暂不支持
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* ── RIGHT: Phase-based AI collaboration panel — master §6.6-6.9 ── */}
        <div className="space-y-3">
          {task.status === '待认领' || task.status === '处理中' ? (
            <RightPanelActive dispatch={dispatch} readonly={readonly} task={task} />
          ) : (
            <RightPanelCompleted task={task} />
          )}
        </div>
      </div>

      {/* Bottom global action bar — only in result-viewing phase and not readonly */}
      {!readonly && isResultViewing ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 px-4 py-3 shadow-lg backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-2">
            <Button
              disabled={!canUndo}
              onClick={() => dispatch({ type: 'expert-undo', taskId: task.id })}
              size="sm"
              variant="outline"
            >
              撤销
            </Button>
            <Button
              disabled={!canRedo}
              onClick={() => dispatch({ type: 'expert-redo', taskId: task.id })}
              size="sm"
              variant="outline"
            >
              重做
            </Button>
            <Button
              onClick={() => setShowResetConfirm(true)}
              size="sm"
              variant="outline"
            >
              完全重置
            </Button>
            <Button
              onClick={() => dispatch({ type: 'expert-retouch-again', taskId: task.id })}
              size="sm"
              variant="outline"
            >
              再修一轮
            </Button>
            <Button
              onClick={() => dispatch({ type: 'expert-deliver', taskId: task.id })}
              size="sm"
            >
              交付
            </Button>
          </div>
        </div>
      ) : null}

      {/* Full reset confirmation dialog */}
      <ConfirmDialog
        cancelLabel="取消"
        confirmLabel="确认重置"
        description="所有精修版本将被清除，仅保留原始图片。此操作不可恢复。"
        onCancel={() => setShowResetConfirm(false)}
        onConfirm={() => {
          dispatch({ type: 'expert-full-reset', taskId: task.id })
          setShowResetConfirm(false)
        }}
        open={showResetConfirm}
        title="确定要完全重置吗？"
      />
        </>
      )}
    </div>
  )
}

// ─── Right Panel: Active phases ──────────────────────────────────────────────

type RightPanelProps = {
  dispatch: React.Dispatch<DemoAction>
  readonly: boolean
  task: ExpertWorkspaceState['tasks'][number]
}

function RightPanelActive({ dispatch, readonly, task }: RightPanelProps) {
  if (readonly) {
    return (
      <Card className="rounded-md">
        <CardHeader><CardTitle className="text-sm">修图记录</CardTitle></CardHeader>
        <CardContent className="space-y-2 text-xs text-muted-foreground">
          <div>已选专家：{task.selectedExpertIds.map((id) => mockExperts.find((e) => e.id === id)?.name ?? id).join('、') || '无'}</div>
          <div>已选建议：{task.selectedSuggestionIds.length} 项</div>
          <div>全局指令：{task.instruction || '无'}</div>
          <div>精修轮次：{task.versionHistory.length - 1} 轮</div>
        </CardContent>
      </Card>
    )
  }

  switch (task.taskPhase) {
    case 'scene-expert-selection':
      return <PhaseSceneExpertSelection dispatch={dispatch} task={task} />
    case 'suggestion-generation':
      return <PhaseSuggestionGeneration dispatch={dispatch} task={task} />
    case 'result-viewing':
      return <PhaseResultViewing dispatch={dispatch} task={task} />
    default:
      return (
        <Card className="rounded-md">
          <CardContent className="py-8 text-center text-sm text-muted-foreground">
            分析中…
          </CardContent>
        </Card>
      )
  }
}

// ─── Phase 1: Scene Recognition + Expert Selection — master §6.7 ─────────────

function PhaseSceneExpertSelection({ dispatch, task }: { dispatch: React.Dispatch<DemoAction>; task: ExpertWorkspaceState['tasks'][number] }) {
  const canStart = task.selectedExpertIds.length >= 1

  return (
    <Card className="rounded-md">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">场景识别与专家选择</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {/* Scene recognition — upper section */}
        <div className="rounded-md bg-muted/50 p-2.5">
          <p className="text-xs font-medium text-muted-foreground">已识别场景</p>
          <p className="mt-0.5 text-sm font-semibold">{task.recognizedScene}</p>
          <Button
            disabled
            size="sm"
            variant="ghost"
            className="mt-1 h-auto px-0 text-xs text-muted-foreground"
          >
            切换场景 — Demo 暂不支持
          </Button>
        </div>

        <Separator />

        {/* Expert list — lower section */}
        <div>
          <p className="mb-2 text-xs font-medium text-muted-foreground">选择处理专家（1-3 位）</p>
          <div className="space-y-2">
            {mockExperts.map((expert) => {
              const selected = task.selectedExpertIds.includes(expert.id)
              return (
                <label
                  className={`flex cursor-pointer items-start gap-2 rounded-md border p-2.5 transition-colors ${
                    selected ? 'border-primary/50 bg-primary/5' : 'hover:bg-muted/50'
                  }`}
                  key={expert.id}
                >
                  <Checkbox
                    checked={selected}
                    disabled={!selected && task.selectedExpertIds.length >= 3}
                    onCheckedChange={() => dispatch({ type: 'toggle-expert-selection', expertId: expert.id, taskId: task.id })}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{expert.name}</p>
                    <p className="text-xs text-muted-foreground">{expert.description}</p>
                  </div>
                </label>
              )
            })}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            {task.selectedExpertIds.length}/3 已选
          </span>
          <Button
            disabled={!canStart}
            onClick={() => dispatch({ type: 'expert-start-processing', taskId: task.id })}
            size="sm"
          >
            开始处理
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

// ─── Phase 2: Suggestion Generation — master §6.8 ────────────────────────────

function PhaseSuggestionGeneration({ dispatch, task }: { dispatch: React.Dispatch<DemoAction>; task: ExpertWorkspaceState['tasks'][number] }) {
  const selectedExperts = mockExperts.filter((e) => task.selectedExpertIds.includes(e.id))

  return (
    <Card className="rounded-md">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">AI 优化建议</CardTitle>
        <p className="text-xs text-muted-foreground">
          基于专家分析生成以下优化方案。请勾选需要保留的项 — {selectedExperts.map((e) => e.name).join('、')}
        </p>
      </CardHeader>
      <CardContent className="space-y-3">
        {/* Suggestions grouped by expert */}
        {selectedExperts.map((expert) => {
          const expertSuggestions = mockSuggestions.filter((s) => s.expertId === expert.id)
          if (expertSuggestions.length === 0) return null
          return (
            <div key={expert.id}>
              <p className="mb-1.5 text-xs font-medium text-muted-foreground">{expert.name}</p>
              <div className="space-y-1.5">
                {expertSuggestions.map((sug) => {
                  const checked = task.selectedSuggestionIds.includes(sug.id)
                  return (
                    <label
                      className={`flex items-start gap-2 rounded border p-2 text-xs transition-colors cursor-pointer ${
                        checked ? 'border-primary/50 bg-primary/5' : 'hover:bg-muted/50'
                      }`}
                      key={sug.id}
                    >
                      <Checkbox
                        checked={checked}
                        onCheckedChange={() => dispatch({ type: 'expert-toggle-suggestion', suggestionId: sug.id, taskId: task.id })}
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-medium">{sug.name}</span>
                          <Badge variant="outline" className="text-[9px] px-1 py-0">{sug.type}</Badge>
                        </div>
                        <p className="mt-0.5 text-muted-foreground">{sug.description}</p>
                        <p className="mt-0.5 text-[10px] text-muted-foreground/70">原因：{sug.reason}</p>
                      </div>
                    </label>
                  )
                })}
              </div>
            </div>
          )
        })}

        <Separator />

        {/* Global instruction */}
        <div>
          <p className="mb-1 text-xs font-medium">全局语义指令 (Global Instruction)</p>
          <Textarea
            onChange={(e) => dispatch({ type: 'update-expert-instruction', instruction: e.target.value, taskId: task.id })}
            placeholder="补充全局修图要求…"
            rows={2}
            value={task.instruction}
          />
        </div>

        <Button
          className="w-full"
          onClick={() => dispatch({ type: 'expert-start-retouch', taskId: task.id })}
        >
          立即生成
        </Button>
      </CardContent>
    </Card>
  )
}

// ─── Phase 3: Result Viewing — master §6.9 ───────────────────────────────────

function PhaseResultViewing({ dispatch, task }: { dispatch: React.Dispatch<DemoAction>; task: ExpertWorkspaceState['tasks'][number] }) {
  const currentVersionNode = task.versionHistory[task.currentVersion]

  return (
    <Card className="rounded-md">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">精修结果</CardTitle>
        <p className="text-xs text-muted-foreground">
          {currentVersionNode.label} — 已完成
        </p>
      </CardHeader>
      <CardContent className="space-y-3">
        {/* Current version info */}
        <div className="rounded-md bg-primary/5 p-2.5 text-xs text-muted-foreground">
          <p>当前版本：{currentVersionNode.label}</p>
          <p>已选建议：{task.selectedSuggestionIds.length} 项</p>
          {task.instruction ? <p>全局指令：{task.instruction}</p> : null}
        </div>

        <Separator />

        {/* Primary actions: 再修一轮 or 交付 */}
        <div className="flex gap-2">
          <Button
            className="flex-1"
            onClick={() => dispatch({ type: 'expert-retouch-again', taskId: task.id })}
            size="sm"
            variant="outline"
          >
            再修一轮
          </Button>
          <Button
            className="flex-1"
            onClick={() => dispatch({ type: 'expert-deliver', taskId: task.id })}
            size="sm"
          >
            交付
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

// ─── Right Panel: Completed task ─────────────────────────────────────────────

function RightPanelCompleted({ task }: { task: ExpertWorkspaceState['tasks'][number] }) {
  return (
    <Card className="rounded-md">
      <CardHeader>
        <CardTitle className="text-sm">修图记录</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-xs text-muted-foreground">
        <div>已选专家：{task.selectedExpertIds.map((id) => mockExperts.find((e) => e.id === id)?.name ?? id).join('、') || '无'}</div>
        <div>已选建议：{task.selectedSuggestionIds.length} 项</div>
        <div>全局指令：{task.instruction || '无'}</div>
        <div>精修轮次：{task.versionHistory.length - 1} 轮</div>
        <div>最终版本：{task.versionHistory[task.versionHistory.length - 1]?.label ?? '-'}</div>
      </CardContent>
    </Card>
  )
}

// ─── Exports ─────────────────────────────────────────────────────────────────

export { ExpertWorkspacePrototype }
