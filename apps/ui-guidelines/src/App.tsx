import { type CSSProperties, useMemo, useState } from 'react'

import {
  Badge,
  Button,
  ModeToggle,
  Separator,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  toast,
} from '@lpgj/ui'
import {
  AlertTriangle,
  ArrowRight,
  Banknote,
  Camera,
  CheckCircle2,
  CircleDot,
  ClipboardCheck,
  Clock3,
  Download,
  Eye,
  FileText,
  Filter,
  ImageIcon,
  Layers3,
  LineChart,
  PanelLeft,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Upload,
  WalletCards,
} from 'lucide-react'

import {
  type DesignScheme,
  type EndpointVariant,
  defaultScheme,
  designSchemes,
  endpointLabels,
} from './design-schemes'

type ColorMap = Record<string, string>

const endpointOrder: EndpointVariant[] = ['merchant', 'customer', 'expert', 'platform', 'growth']

const endpointDescriptions: Record<EndpointVariant, string> = {
  merchant: '照片资产、生产进度、二销指标和资金结果在同一经营桌面上扫描。',
  customer: '照片优先，价格权益和已购状态只在用户做决策时出现。',
  expert: '中央画布优先，版本、反馈和语义指令围绕修图判断组织。',
  platform: '高密度审核、财务和风控队列，所有风险都能追责到人。',
  growth: '用照片和数据故事解释二销 ROI、大师精修价值和策略复盘。',
}

const photoSeeds = ['lpgj-style-01', 'lpgj-style-02', 'lpgj-style-03', 'lpgj-style-04']

const statusSamples = [
  ['pending', '待上传', '#B45309'],
  ['processing', 'AI 处理中', '#2563EB'],
  ['success', '已入库', '#059669'],
  ['risk', '逾期风险', '#DC2626'],
  ['neutral', '只读归档', '#71717A'],
]

function App() {
  const [schemeId, setSchemeId] = useState(defaultScheme.id)
  const activeScheme = useMemo(
    () => designSchemes.find((scheme) => scheme.id === schemeId) ?? defaultScheme,
    [schemeId],
  )
  const [endpoint, setEndpoint] = useState<EndpointVariant>(activeScheme.variant)

  const colors = useMemo(() => toColorMap(activeScheme), [activeScheme])
  const style = useMemo(() => createSchemeStyle(colors), [colors])

  const selectScheme = (nextScheme: DesignScheme) => {
    setSchemeId(nextScheme.id)
    setEndpoint(nextScheme.variant)
  }

  const showSourceHint = () => {
    toast.info('规范源文件：/Users/xiaojun/Projects/lpgj/DESIGN.md')
  }

  return (
    <TooltipProvider>
      <main className="min-h-screen bg-background text-foreground">
        <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur">
          <div className="mx-auto flex w-full max-w-[1500px] items-center justify-between gap-4 px-5 py-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline">UI Guidelines</Badge>
                <Badge variant="secondary">5 套影像经营设计方案</Badge>
              </div>
              <h1 className="mt-2 text-xl font-semibold tracking-normal md:text-2xl">
                旅拍管家 UI 规范可视化
              </h1>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Button onClick={showSourceHint} variant="outline">
                <FileText className="size-4" />
                规范文档
              </Button>
              <ModeToggle />
            </div>
          </div>
        </header>

        <div
          className="mx-auto grid w-full max-w-[1500px] gap-5 px-5 py-5 xl:grid-cols-[320px_minmax(0,1fr)]"
          style={style}
        >
          <aside className="space-y-4 xl:sticky xl:top-24 xl:self-start">
            <SchemeSwitcher activeId={activeScheme.id} onSelect={selectScheme} />
            <PalettePanel scheme={activeScheme} />
          </aside>

          <section className="min-w-0 space-y-5">
            <SchemeIntro colors={colors} scheme={activeScheme} />
            <EndpointTabs endpoint={endpoint} onChange={setEndpoint} />
            <EndpointPreview colors={colors} endpoint={endpoint} scheme={activeScheme} />
            <ComponentLanguage colors={colors} scheme={activeScheme} />
          </section>
        </div>
      </main>
    </TooltipProvider>
  )
}

function SchemeSwitcher({
  activeId,
  onSelect,
}: {
  activeId: string
  onSelect: (scheme: DesignScheme) => void
}) {
  return (
    <section className="rounded-lg border bg-card p-4 shadow-sm">
      <div className="flex items-center gap-2">
        <SlidersHorizontal className="size-4 text-muted-foreground" />
        <h2 className="text-sm font-semibold">设计方案</h2>
      </div>
      <div className="mt-4 space-y-2">
        {designSchemes.map((scheme, index) => (
          <button
            className="group w-full rounded-md border bg-background p-3 text-left transition-colors hover:bg-muted data-[active=true]:border-foreground data-[active=true]:bg-foreground data-[active=true]:text-background"
            data-active={activeId === scheme.id}
            key={scheme.id}
            onClick={() => onSelect(scheme)}
            type="button"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-xs opacity-70">0{index + 1}</span>
              <Badge className="group-data-[active=true]:border-background" variant="outline">
                {endpointLabels[scheme.variant]}
              </Badge>
            </div>
            <p className="mt-3 text-sm font-semibold">{scheme.name}</p>
            <p className="mt-1 text-xs leading-5 opacity-70">{scheme.tagline}</p>
          </button>
        ))}
      </div>
    </section>
  )
}

function SchemeIntro({ colors, scheme }: { colors: ColorMap; scheme: DesignScheme }) {
  return (
    <article
      className="overflow-hidden rounded-lg border shadow-sm"
      style={{
        background: colors.Surface,
        borderColor: colors.Line,
        color: colors.Ink,
      }}
    >
      <div className="grid gap-0 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="p-5 md:p-7">
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              style={{
                borderColor: colors.Line,
                background: colors.Canvas,
                color: colors.Ink,
              }}
              variant="outline"
            >
              {endpointLabels[scheme.variant]}
            </Badge>
            <Badge
              style={{
                borderColor: colors.Line,
                background: colors.Accent,
                color: getReadableText(colors.Accent),
              }}
              variant="outline"
            >
              推荐方案
            </Badge>
          </div>
          <h2 className="mt-5 max-w-3xl text-3xl font-semibold tracking-normal md:text-5xl">
            {scheme.name}
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7" style={{ color: colors.MutedInk }}>
            {scheme.summary}
          </p>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {scheme.surfaces.map((surface) => (
              <div
                className="rounded-md border p-3"
                key={surface.label}
                style={{ background: colors.Canvas, borderColor: colors.Line }}
              >
                <p className="text-xs" style={{ color: colors.MutedInk }}>
                  {surface.label}
                </p>
                <p className="mt-2 font-mono text-sm font-semibold">{surface.value}</p>
                <p className="mt-1 text-xs leading-5" style={{ color: colors.MutedInk }}>
                  {surface.note}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div
          className="border-t p-5 lg:border-l lg:border-t-0"
          style={{ background: colors.Canvas, borderColor: colors.Line }}
        >
          <h3 className="text-sm font-semibold">Typography</h3>
          <div className="mt-4 space-y-3 text-sm">
            <SpecLine label="标题" value={scheme.typography.heading} />
            <SpecLine label="正文" value={scheme.typography.body} />
            <SpecLine label="数据" value={scheme.typography.mono} />
          </div>
          <Separator className="my-5" style={{ background: colors.Line }} />
          <h3 className="text-sm font-semibold">适用范围</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {scheme.bestFor.map((item) => (
              <span
                className="rounded-md border px-2 py-1 text-xs"
                key={item}
                style={{ borderColor: colors.Line, color: colors.MutedInk }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

function PalettePanel({ scheme }: { scheme: DesignScheme }) {
  return (
    <section className="rounded-lg border bg-card p-4 shadow-sm">
      <div className="flex items-center gap-2">
        <CircleDot className="size-4 text-muted-foreground" />
        <h2 className="text-sm font-semibold">方案色板</h2>
      </div>
      <div className="mt-4 space-y-2">
        {scheme.colors.map((color) => (
          <div className="rounded-md border bg-background p-2" key={color.role}>
            <div className="flex items-center gap-3">
              <span
                className="size-9 rounded-md border"
                style={{ background: color.hex, borderColor: 'var(--border)' }}
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{color.role}</p>
                <p className="font-mono text-xs text-muted-foreground">{color.hex}</p>
              </div>
            </div>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">{color.usage}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function EndpointTabs({
  endpoint,
  onChange,
}: {
  endpoint: EndpointVariant
  onChange: (endpoint: EndpointVariant) => void
}) {
  return (
    <Tabs value={endpoint} onValueChange={(value) => onChange(value as EndpointVariant)}>
      <div className="overflow-x-auto pb-1">
        <TabsList className="h-auto min-w-max justify-start">
          {endpointOrder.map((item) => (
            <TabsTrigger key={item} value={item}>
              {endpointLabels[item]}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
    </Tabs>
  )
}

function EndpointPreview({
  colors,
  endpoint,
  scheme,
}: {
  colors: ColorMap
  endpoint: EndpointVariant
  scheme: DesignScheme
}) {
  return (
    <Tabs value={endpoint}>
      {endpointOrder.map((item) => (
        <TabsContent className="mt-0" key={item} value={item}>
          <PreviewFrame colors={colors} endpoint={item} scheme={scheme}>
            {item === 'merchant' ? <MerchantPreview colors={colors} /> : null}
            {item === 'customer' ? <CustomerPreview colors={colors} /> : null}
            {item === 'expert' ? <ExpertPreview /> : null}
            {item === 'platform' ? <PlatformPreview colors={colors} /> : null}
            {item === 'growth' ? <GrowthPreview colors={colors} /> : null}
          </PreviewFrame>
        </TabsContent>
      ))}
    </Tabs>
  )
}

function PreviewFrame({
  children,
  colors,
  endpoint,
  scheme,
}: {
  children: React.ReactNode
  colors: ColorMap
  endpoint: EndpointVariant
  scheme: DesignScheme
}) {
  return (
    <article
      className="overflow-hidden rounded-lg border shadow-sm"
      style={{ background: colors.Surface, borderColor: colors.Line, color: colors.Ink }}
    >
      <div className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between md:p-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge style={{ borderColor: colors.Line, color: colors.Ink }} variant="outline">
              {endpointLabels[endpoint]}
            </Badge>
            <Badge
              style={{
                background: scheme.variant === endpoint ? colors.Accent : colors.Canvas,
                borderColor: colors.Line,
                color:
                  scheme.variant === endpoint ? getReadableText(colors.Accent) : colors.MutedInk,
              }}
              variant="outline"
            >
              {scheme.variant === endpoint ? '原生适配' : '跨端预览'}
            </Badge>
          </div>
          <h2 className="mt-3 text-lg font-semibold">{endpointLabels[endpoint]}样例</h2>
          <p className="mt-1 text-sm leading-6" style={{ color: colors.MutedInk }}>
            {endpointDescriptions[endpoint]}
          </p>
        </div>
        <Button
          style={{
            background: colors.Ink,
            borderColor: colors.Ink,
            color: getReadableText(colors.Ink),
          }}
        >
          查看规则
          <ArrowRight className="size-4" />
        </Button>
      </div>
      <div
        className="border-t p-4 md:p-5"
        style={{ background: colors.Canvas, borderColor: colors.Line }}
      >
        {children}
      </div>
    </article>
  )
}

function MerchantPreview({ colors }: { colors: ColorMap }) {
  const rows = [
    ['LP20260530-1842', '云南大理旅拍', '待上传', '¥4,862.70', '64 张底片'],
    ['LP20260529-0936', '海岸婚纱双人', '修图中', '¥8,416.20', '5 张大师'],
    ['LP20260528-7715', '古城亲子写真', '已完成', '¥2,934.50', '18 张精修'],
  ]

  return (
    <div className="grid gap-4 xl:grid-cols-[220px_minmax(0,1fr)_300px]">
      <nav
        className="hidden rounded-md border p-3 xl:block"
        style={{ background: colors.Surface, borderColor: colors.Line }}
      >
        {['经营概览', '订单中心', '照片资产', '生产工单', '二销策略', '财务结算'].map(
          (item, index) => (
            <button
              className="mb-1 flex h-9 w-full items-center gap-2 rounded-md px-3 text-left text-sm transition-colors"
              key={item}
              style={{
                background: index === 0 ? colors.Canvas : 'transparent',
                color: index === 0 ? colors.Ink : colors.MutedInk,
              }}
              type="button"
            >
              <PanelLeft className="size-4" />
              {item}
            </button>
          ),
        )}
      </nav>
      <section className="min-w-0 space-y-4">
        <div className="grid gap-3 md:grid-cols-4">
          <MetricCard
            colors={colors}
            icon={<Banknote className="size-4" />}
            label="今日营收"
            value="¥38,472.6"
          />
          <MetricCard
            colors={colors}
            icon={<ClipboardCheck className="size-4" />}
            label="待处理"
            value="17"
          />
          <MetricCard
            colors={colors}
            icon={<LineChart className="size-4" />}
            label="二销 ROI"
            value="2.84x"
          />
          <MetricCard
            colors={colors}
            icon={<WalletCards className="size-4" />}
            label="可提现"
            value="¥92,618.3"
          />
        </div>
        <div
          className="rounded-md border"
          style={{ background: colors.Surface, borderColor: colors.Line }}
        >
          <div
            className="flex flex-wrap items-center justify-between gap-3 border-b p-3"
            style={{ borderColor: colors.Line }}
          >
            <div>
              <h3 className="font-semibold">订单与照片资产队列</h3>
              <p className="text-sm" style={{ color: colors.MutedInk }}>
                状态、金额、资产层级和下一步动作同屏可见。
              </p>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline">
                <Filter className="size-4" />
                筛选
              </Button>
              <Button size="sm">
                <Upload className="size-4" />
                上传底片
              </Button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-sm">
              <thead style={{ background: colors.Canvas, color: colors.MutedInk }}>
                <tr>
                  <th className="px-3 py-3 text-left font-medium">订单</th>
                  <th className="px-3 py-3 text-left font-medium">套餐</th>
                  <th className="px-3 py-3 text-left font-medium">状态</th>
                  <th className="px-3 py-3 text-right font-medium">金额</th>
                  <th className="px-3 py-3 text-left font-medium">资产</th>
                  <th className="px-3 py-3 text-right font-medium">操作</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([order, product, status, amount, assets]) => (
                  <tr className="border-t" key={order} style={{ borderColor: colors.Line }}>
                    <td className="px-3 py-3 font-mono text-xs">{order}</td>
                    <td className="px-3 py-3">{product}</td>
                    <td className="px-3 py-3">
                      <StatusPill label={status} />
                    </td>
                    <td className="px-3 py-3 text-right font-mono">{amount}</td>
                    <td className="px-3 py-3">{assets}</td>
                    <td className="px-3 py-3 text-right">
                      <Button size="sm" variant="ghost">
                        进入工单
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <AssetRail colors={colors} />
    </div>
  )
}

function CustomerPreview({ colors }: { colors: ColorMap }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[360px_minmax(0,1fr)]">
      <div
        className="mx-auto w-full max-w-[360px] rounded-[34px] border p-3 shadow-sm"
        style={{ background: '#0C0A09', borderColor: '#2A2521' }}
      >
        <div
          className="overflow-hidden rounded-[26px]"
          style={{ background: '#FAFAF9', color: '#1C1917' }}
        >
          <div className="flex items-center justify-between px-4 py-3">
            <div>
              <p className="text-xs text-stone-500">大理洱海旅拍</p>
              <h3 className="text-base font-semibold">待确认选片</h3>
            </div>
            <span className="rounded-full border border-amber-300 bg-amber-50 px-2 py-1 text-xs text-amber-800">
              已选 18/15
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 px-3 pb-24">
            {photoSeeds.map((seed, index) => (
              <PhotoTile index={index} key={seed} seed={seed} />
            ))}
          </div>
          <div className="sticky bottom-0 border-t border-white/20 bg-stone-950/92 p-3 text-white backdrop-blur">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-stone-300">超出 3 张，当前阶梯 ¥48/张</p>
                <p className="font-mono text-lg font-semibold">待支付 ¥144.00</p>
              </div>
              <Button className="bg-white text-stone-950 hover:bg-white/90" size="sm">
                确认选片
              </Button>
            </div>
          </div>
        </div>
      </div>

      <section className="grid content-start gap-4 md:grid-cols-2">
        <GuidelineCard
          colors={colors}
          icon={<ImageIcon className="size-4" />}
          title="照片优先"
          lines={['照片占据主要面积', '大图预览使用深色背景', '操作层不遮挡主体']}
        />
        <GuidelineCard
          colors={colors}
          icon={<Banknote className="size-4" />}
          title="价格权益透明"
          lines={['套餐内/超额同屏可见', '阶梯变化短促反馈', '价格不做大红促销条']}
        />
        <GuidelineCard
          colors={colors}
          icon={<Sparkles className="size-4" />}
          title="大师精修价值"
          lines={['专家署名', 'before/after 对比', '修图思路文字说明']}
        />
        <GuidelineCard
          colors={colors}
          icon={<Download className="size-4" />}
          title="已购状态"
          lines={['下载、返修、满意收货按状态出现', '状态必须有文字', '底部栏避开 safe area']}
        />
      </section>
    </div>
  )
}

function ExpertPreview() {
  return (
    <div className="grid overflow-hidden rounded-md border border-zinc-800 bg-[#111113] text-zinc-100 lg:grid-cols-[240px_minmax(0,1fr)_300px]">
      <aside className="border-b border-zinc-800 p-4 lg:border-b-0 lg:border-r">
        <h3 className="text-sm font-semibold">反馈与版本</h3>
        <div className="mt-4 rounded-md border border-amber-500/40 bg-amber-500/10 p-3">
          <p className="text-xs font-medium text-amber-200">返修 x1</p>
          <p className="mt-1 text-sm leading-5 text-amber-50">
            降低面部锐化，加强天空层次，保留胶片颗粒。
          </p>
        </div>
        <div className="mt-4 space-y-3">
          {['原片导入', '大师初稿', '用户拒绝版本', '当前调整'].map((item, index) => (
            <div className="flex items-center gap-3" key={item}>
              <span className="flex size-7 items-center justify-center rounded-md border border-zinc-700 bg-zinc-900 font-mono text-xs">
                {index + 1}
              </span>
              <div>
                <p className="text-sm">{item}</p>
                <p className="font-mono text-xs text-zinc-500">20:{17 + index * 6}</p>
              </div>
            </div>
          ))}
        </div>
      </aside>
      <section className="min-h-[520px] p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs text-zinc-500">任务 RT-58391</p>
            <h3 className="font-semibold">大理海景大师精修</h3>
          </div>
          <div className="flex gap-2">
            <Button className="border-zinc-700 bg-zinc-900 text-white hover:bg-zinc-800" size="sm">
              对比原片
            </Button>
            <Button className="bg-white text-zinc-950 hover:bg-white/90" size="sm">
              提交定稿
            </Button>
          </div>
        </div>
        <div className="mt-4 grid min-h-[420px] place-items-center rounded-md border border-zinc-800 bg-zinc-900">
          <div className="relative aspect-[4/3] w-full max-w-3xl overflow-hidden rounded-md border border-zinc-700 bg-zinc-800">
            <img
              alt="专家工作台照片预览"
              className="h-full w-full object-cover"
              src="https://picsum.photos/seed/lpgj-expert-canvas/1100/825"
            />
            <div className="absolute left-4 top-4 rounded-md border border-white/10 bg-zinc-950/80 px-3 py-2 text-xs backdrop-blur">
              当前显示：大师修图版本
            </div>
            <div className="absolute bottom-4 right-4 rounded-md border border-white/10 bg-zinc-950/80 px-3 py-2 text-xs backdrop-blur">
              长按或快捷键 \ 对比原图
            </div>
          </div>
        </div>
      </section>
      <aside className="border-t border-zinc-800 p-4 lg:border-l lg:border-t-0">
        <h3 className="text-sm font-semibold">语义控制台</h3>
        <div className="mt-4 space-y-3">
          {['降低锐化强度', '保留肤色通透', '增强天空层次'].map((item) => (
            <label
              className="flex items-center gap-3 rounded-md border border-zinc-800 bg-zinc-900 p-3 text-sm"
              key={item}
            >
              <input className="size-4 accent-white" defaultChecked type="checkbox" />
              {item}
            </label>
          ))}
        </div>
        <div className="mt-4 rounded-md border border-zinc-800 bg-zinc-900 p-3">
          <label className="text-xs text-zinc-400" htmlFor="semantic-command">
            语义指令
          </label>
          <textarea
            className="mt-2 min-h-24 w-full resize-none rounded-md border border-zinc-800 bg-[#111113] p-3 text-sm outline-none focus:ring-2 focus:ring-white/30"
            defaultValue="按用户意见降低面部锐化，同时让天空更有层次。"
            id="semantic-command"
          />
        </div>
      </aside>
    </div>
  )
}

function PlatformPreview({ colors }: { colors: ColorMap }) {
  const rows = [
    ['WD-78219', '提现审核', '待审核', '¥21,480.60', '财务负责人'],
    ['QA-39108', '质量争议', '处理中', '返修 x2', '平台质检'],
    ['RC-64027', '风险预警', '高风险', '超时 31h', '运营负责人'],
    ['TS-20841', '任务调度', '待处理', '积压 14', '调度台'],
  ]

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
      <div
        className="rounded-md border"
        style={{ background: colors.Surface, borderColor: colors.Line }}
      >
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-b p-3"
          style={{ borderColor: colors.Line }}
        >
          <div>
            <h3 className="font-semibold">审核与风险队列</h3>
            <p className="text-sm" style={{ color: colors.MutedInk }}>
              严重程度、责任方、处理时限和下一步动作同屏。
            </p>
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline">
              <Search className="size-4" />
              搜索
            </Button>
            <Button size="sm" variant="outline">
              批量处理
            </Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead style={{ background: colors.Canvas, color: colors.MutedInk }}>
              <tr>
                <th className="px-3 py-3 text-left font-medium">编号</th>
                <th className="px-3 py-3 text-left font-medium">类型</th>
                <th className="px-3 py-3 text-left font-medium">状态</th>
                <th className="px-3 py-3 text-right font-medium">对象</th>
                <th className="px-3 py-3 text-left font-medium">责任方</th>
                <th className="px-3 py-3 text-right font-medium">动作</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([id, type, status, object, owner]) => (
                <tr className="border-t" key={id} style={{ borderColor: colors.Line }}>
                  <td className="px-3 py-3 font-mono text-xs">{id}</td>
                  <td className="px-3 py-3">{type}</td>
                  <td className="px-3 py-3">
                    <StatusPill label={status} />
                  </td>
                  <td className="px-3 py-3 text-right font-mono">{object}</td>
                  <td className="px-3 py-3">{owner}</td>
                  <td className="px-3 py-3 text-right">
                    <Button size="sm" variant="ghost">
                      处理
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <section className="space-y-4">
        <GuidelineCard
          colors={colors}
          icon={<AlertTriangle className="size-4" />}
          title="风控分级"
          lines={['P0 / P1 / P2 分级清楚', '显示责任方与处理时限', '告警不覆盖工作流']}
        />
        <GuidelineCard
          colors={colors}
          icon={<ShieldCheck className="size-4" />}
          title="高风险操作"
          lines={['冻结、拒绝、强制完成需二次确认', '财务动作展示资金方向', '处理后保留审计记录']}
        />
      </section>
    </div>
  )
}

function GrowthPreview({ colors }: { colors: ColorMap }) {
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
      <section
        className="relative min-h-[440px] overflow-hidden rounded-md border p-5"
        style={{ background: colors.Surface, borderColor: colors.Line }}
      >
        <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Badge style={{ background: colors.Accent, color: getReadableText(colors.Accent) }}>
              二销复盘
            </Badge>
            <h3 className="mt-5 max-w-xl text-3xl font-semibold leading-tight md:text-5xl">
              大师精修让高意向照片转化提升 2.84x
            </h3>
            <p className="mt-4 max-w-lg text-sm leading-6" style={{ color: colors.MutedInk }}>
              用照片热力、收藏行为和支付转化解释策略，而不是只展示最终收入数字。
            </p>
          </div>
          <div className="grid gap-3">
            {photoSeeds.slice(0, 3).map((seed, index) => (
              <div
                className="overflow-hidden rounded-md border"
                key={seed}
                style={{ borderColor: colors.Line }}
              >
                <img
                  alt={`增长专题照片 ${index + 1}`}
                  className="h-28 w-full object-cover"
                  src={`https://picsum.photos/seed/${seed}-growth/640/360`}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          <MetricCard
            colors={colors}
            icon={<LineChart className="size-4" />}
            label="加购转化"
            value="28.4%"
          />
          <MetricCard
            colors={colors}
            icon={<Eye className="size-4" />}
            label="高停留照片"
            value="146"
          />
          <MetricCard
            colors={colors}
            icon={<Sparkles className="size-4" />}
            label="大师溢价"
            value="¥19,360"
          />
        </div>
      </section>
      <section className="space-y-4">
        <GuidelineCard
          colors={colors}
          icon={<Camera className="size-4" />}
          title="照片与数据并置"
          lines={[
            '先给结论，再展示证据',
            '照片热力墙辅助解释审美偏好',
            '只用于低频专题，不替代后台',
          ]}
        />
        <GuidelineCard
          colors={colors}
          icon={<Layers3 className="size-4" />}
          title="章节化叙事"
          lines={['非对称网格', '大图和数据故事组合', '结论必须有指标口径']}
        />
      </section>
    </div>
  )
}

function ComponentLanguage({ colors, scheme }: { colors: ColorMap; scheme: DesignScheme }) {
  return (
    <section className="rounded-lg border bg-card p-4 shadow-sm md:p-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <h2 className="text-lg font-semibold">组件语言与禁用项</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            方案色板只在展示台局部生效；真实产品页仍以共享 token 为准。
          </p>
        </div>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline">禁用原因示例</Button>
          </TooltipTrigger>
          <TooltipContent>还需选择 2 张大师精修候选图</TooltipContent>
        </Tooltip>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="rounded-md border bg-background p-4">
          <h3 className="font-semibold">状态徽标</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {statusSamples.map(([key, label, color]) => (
              <span
                className="rounded-md border px-2 py-1 text-xs font-medium"
                key={key}
                style={{ borderColor: color, background: `${color}14`, color }}
              >
                {label}
              </span>
            ))}
          </div>
          <Separator className="my-4" />
          <div className="grid gap-3 md:grid-cols-3">
            <Button>
              <CheckCircle2 className="size-4" />
              保存更改
            </Button>
            <Button variant="outline">
              <Download className="size-4" />
              导出明细
            </Button>
            <Button variant="destructive">
              <AlertTriangle className="size-4" />
              拒绝申请
            </Button>
          </div>
        </div>

        <div className="rounded-md border bg-background p-4">
          <h3 className="font-semibold">当前方案避免</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {scheme.avoid.map((item) => (
              <li className="flex items-start gap-2" key={item}>
                <span
                  className="mt-1 size-1.5 rounded-full"
                  style={{ background: colors.Accent }}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function AssetRail({ colors }: { colors: ColorMap }) {
  const stages = [
    ['底片', '64 / 64', '#059669'],
    ['AI 初修', '处理中', '#2563EB'],
    ['标准精修', '12 / 18', '#71717A'],
    ['大师精修', '3 / 5', '#A16207'],
  ]

  return (
    <section
      className="rounded-md border p-4"
      style={{ background: colors.Surface, borderColor: colors.Line }}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="font-semibold">照片资产轨道</h3>
          <p className="text-sm" style={{ color: colors.MutedInk }}>
            三层资产关系必须可见。
          </p>
        </div>
        <Clock3 className="size-4" style={{ color: colors.MutedInk }} />
      </div>
      <div className="mt-4 space-y-4">
        {stages.map(([label, value, tone], index) => (
          <div key={label}>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span>{label}</span>
              <span className="font-mono" style={{ color: colors.MutedInk }}>
                {value}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full" style={{ background: colors.Canvas }}>
              <div
                className="h-full rounded-full"
                style={{ background: tone, width: `${100 - index * 14}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function PhotoTile({ index, seed }: { index: number; seed: string }) {
  const selected = index === 0 || index === 2

  return (
    <button className="group relative overflow-hidden rounded-lg bg-white text-left" type="button">
      <img
        alt={`相册照片 ${index + 1}`}
        className="aspect-[3/4] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        src={`https://picsum.photos/seed/${seed}/360/480`}
      />
      <div className="absolute left-2 top-2 rounded-md bg-black/70 px-2 py-1 text-[11px] text-white">
        {index % 3 === 0 ? '大师' : index % 3 === 1 ? '精修' : '原片'}
      </div>
      {selected ? (
        <div className="absolute bottom-2 right-2 flex size-7 items-center justify-center rounded-full bg-emerald-600 text-white">
          <CheckCircle2 className="size-4" />
        </div>
      ) : null}
    </button>
  )
}

function MetricCard({
  colors,
  icon,
  label,
  value,
}: {
  colors: ColorMap
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div
      className="rounded-md border p-3"
      style={{ background: colors.Surface, borderColor: colors.Line }}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm" style={{ color: colors.MutedInk }}>
          {label}
        </p>
        <span style={{ color: colors.MutedInk }}>{icon}</span>
      </div>
      <p className="mt-3 font-mono text-xl font-semibold">{value}</p>
    </div>
  )
}

function GuidelineCard({
  colors,
  icon,
  lines,
  title,
}: {
  colors: ColorMap
  icon: React.ReactNode
  lines: string[]
  title: string
}) {
  return (
    <div
      className="rounded-md border p-4"
      style={{ background: colors.Surface, borderColor: colors.Line }}
    >
      <div className="flex items-center gap-2">
        <span style={{ color: colors.Accent }}>{icon}</span>
        <h3 className="font-semibold">{title}</h3>
      </div>
      <ul className="mt-3 space-y-2 text-sm" style={{ color: colors.MutedInk }}>
        {lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </div>
  )
}

function StatusPill({ label }: { label: string }) {
  const status =
    label.includes('完成') || label.includes('入库')
      ? ['#059669', '#ECFDF5']
      : label.includes('风险') || label.includes('逾期')
        ? ['#DC2626', '#FEF2F2']
        : label.includes('待')
          ? ['#B45309', '#FFFBEB']
          : ['#2563EB', '#EFF6FF']

  return (
    <span
      className="rounded-md border px-2 py-1 text-xs font-medium"
      style={{ borderColor: status[0], background: status[1], color: status[0] }}
    >
      {label}
    </span>
  )
}

function SpecLine({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs opacity-65">{label}</p>
      <p className="mt-1 font-medium">{value}</p>
    </div>
  )
}

function toColorMap(scheme: DesignScheme): ColorMap {
  const map = scheme.colors.reduce<ColorMap>((result, color) => {
    result[color.role] = color.hex
    return result
  }, {})

  return {
    Canvas:
      map.Canvas ??
      map['Gallery Canvas'] ??
      map['Console Background'] ??
      map['Command Canvas'] ??
      map['Editorial Canvas'] ??
      '#F7F7F4',
    Surface:
      map.Surface ??
      map['Paper Surface'] ??
      map['Control Panel'] ??
      map['Command Surface'] ??
      map['Editorial Surface'] ??
      '#FFFFFF',
    Ink:
      map.Ink ??
      map['Gallery Ink'] ??
      map['Console Text'] ??
      map['Command Ink'] ??
      map['Editorial Ink'] ??
      '#18181B',
    MutedInk:
      map['Muted Ink'] ??
      map['Console Muted'] ??
      map['Gallery Ink'] ??
      map['Command Ink'] ??
      map['Editorial Ink'] ??
      '#71717A',
    Line: map.Line ?? map['Command Line'] ?? map['Soft Line'] ?? '#D8D6CF',
    Accent:
      map['Studio Gold'] ??
      map['Value Gold'] ??
      map['Feedback Amber'] ??
      map['Command Blue'] ??
      map['Sepia Accent'] ??
      '#A16207',
  }
}

function createSchemeStyle(colors: ColorMap): CSSProperties {
  return {
    '--scheme-canvas': colors.Canvas,
    '--scheme-surface': colors.Surface,
    '--scheme-ink': colors.Ink,
    '--scheme-muted-ink': colors.MutedInk,
    '--scheme-line': colors.Line,
    '--scheme-accent': colors.Accent,
  } as CSSProperties
}

function getReadableText(hex: string) {
  const normalized = hex.replace('#', '')
  if (normalized.length !== 6) {
    return '#FFFFFF'
  }

  const red = Number.parseInt(normalized.slice(0, 2), 16)
  const green = Number.parseInt(normalized.slice(2, 4), 16)
  const blue = Number.parseInt(normalized.slice(4, 6), 16)
  const brightness = (red * 299 + green * 587 + blue * 114) / 1000

  return brightness > 150 ? '#18181B' : '#FFFFFF'
}

export default App
