import { type CSSProperties, type ReactNode } from 'react'

import {
  Badge,
  Button,
  Card,
  Input,
  Label,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@lpgj/lp-design'
import {
  defaultColorTokens,
  radiusTokens,
  spacingTokens,
  themeColorTokens,
  typographyTokens,
} from '@lpgj/tokens'
import {
  ArrowRight,
  Banknote,
  Camera,
  ClipboardCheck,
  Clock3,
  Download,
  Eye,
  Filter,
  ImageIcon,
  Layers3,
  LineChart,
  PanelLeft,
  Search,
  ShieldCheck,
  Sparkles,
  Upload,
  WalletCards,
} from 'lucide-react'

import { type DesignScheme, type EndpointVariant, endpointLabels } from './design-schemes'
import { endpointDescriptions } from './guidelines-data'
import { StatusBadge } from './status-display'

const photoPrompts = [
  'high-end destination wedding portrait by erhai lake, soft natural light, elegant styling, realistic photography, premium travel photography campaign',
  'romantic couple in ancient town alley, editorial travel portrait, warm sunlight, cinematic realism, premium destination photography',
  'seaside vow portrait with wind movement, refined color grading, realistic skin tones, luxury travel photography style',
  'mountain meadow bridal portrait, soft sunset, layered depth, realistic destination wedding photo, premium editorial style',
  'window light indoor portrait, soft highlights, clean composition, premium travel portrait photography, realistic details',
  'lakeside flowing dress portrait, calm water reflection, golden hour, realistic destination editorial photo',
]

function createImageUrl(prompt: string, imageSize: string) {
  return `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodeURIComponent(prompt)}&image_size=${imageSize}`
}

export function EndpointPreview({
  endpoint,
  scheme,
  themeStyle,
}: {
  endpoint: EndpointVariant
  scheme: DesignScheme
  themeStyle: CSSProperties
}) {
  return (
    <PreviewFrame endpoint={endpoint} scheme={scheme} themeStyle={themeStyle}>
      {endpoint === 'merchant' ? <MerchantPreview /> : null}
      {endpoint === 'customer' ? <CustomerPreview /> : null}
      {endpoint === 'expert' ? <ExpertPreview /> : null}
      {endpoint === 'platform' ? <PlatformPreview /> : null}
      {endpoint === 'growth' ? <GrowthPreview /> : null}
    </PreviewFrame>
  )
}

function PreviewFrame({
  children,
  endpoint,
  scheme,
  themeStyle,
}: {
  children: ReactNode
  endpoint: EndpointVariant
  scheme: DesignScheme
  themeStyle: CSSProperties
}) {
  return (
    <article
      className="overflow-hidden rounded-lg border border-border bg-card text-card-foreground shadow-sm"
      style={{
        ...themeStyle,
      }}
    >
      <div className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between md:p-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline">{endpointLabels[endpoint]}</Badge>
            <Badge variant={scheme.variant === endpoint ? 'default' : 'secondary'}>
              {scheme.variant === endpoint ? '原生适配' : '跨端预览'}
            </Badge>
          </div>
          <h2 className="mt-3 text-lg font-semibold">{endpointLabels[endpoint]}样例</h2>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            {endpointDescriptions[endpoint]}
          </p>
        </div>
        <Button>
          当前端规则
          <ArrowRight className="size-4" />
        </Button>
      </div>
      <div className="space-y-5 border-t border-border bg-background p-4 md:p-5">
        <section className="grid gap-4">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold">模板示例</p>
              <p className="mt-1 text-sm text-muted-foreground">
                先看当前端的页面骨架和模块关系，再往下查具体 token 用法。
              </p>
            </div>
            <Badge variant="outline">当前端模板</Badge>
          </div>
          {children}
        </section>
        <TokenShowcase endpoint={endpoint} />
      </div>
    </article>
  )
}

function TokenShowcase({ endpoint }: { endpoint: EndpointVariant }) {
  const desktopEndpoint =
    endpoint === 'merchant' || endpoint === 'platform' || endpoint === 'expert'
  const colorItems = desktopEndpoint ? themeColorTokens[endpoint] : defaultColorTokens
  const semanticColorPriority = [
    'brand-primary',
    'brand-primary-soft',
    'state-processing',
    'state-success',
    'state-warning',
    'state-risk',
    'photo-raw',
    'photo-standard',
    'photo-master',
    'surface-canvas',
    'surface-panel',
    'text-primary',
  ]
  const semanticColors = colorItems
    .filter((item) => /^(brand-|state-|photo-|surface-|text-)/.test(item.name))
    .sort((left, right) => {
      const leftIndex = semanticColorPriority.indexOf(left.name)
      const rightIndex = semanticColorPriority.indexOf(right.name)
      const normalizedLeft = leftIndex === -1 ? semanticColorPriority.length : leftIndex
      const normalizedRight = rightIndex === -1 ? semanticColorPriority.length : rightIndex
      return normalizedLeft - normalizedRight || left.name.localeCompare(right.name)
    })

  const spacingScale = spacingTokens.filter((item) =>
    ['space-1', 'space-2', 'space-3', 'space-4', 'space-6', 'space-8'].includes(item.token),
  )
  const radiusScale = radiusTokens.filter((item) =>
    [
      'radius-none',
      'radius-xs',
      'radius-sm',
      'radius-md',
      'radius-lg',
      'radius-xl',
      'radius-2xl',
      'radius-full',
    ].includes(item.token),
  )

  return (
    <section className="grid gap-4">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold">Token Showroom</p>
          <p className="mt-1 text-sm text-muted-foreground">
            按类型查看颜色、字体、间距和节奏，让 token 浏览更聚焦，不再一屏拉到底。
          </p>
        </div>
        <Badge variant="outline">{endpointLabels[endpoint]} 范例</Badge>
      </div>

      <Tabs className="grid gap-4" defaultValue="color">
        <TabsList className="h-auto w-full justify-start overflow-x-auto">
          <TabsTrigger value="color">颜色</TabsTrigger>
          <TabsTrigger value="type">字体</TabsTrigger>
          <TabsTrigger value="space">间距</TabsTrigger>
          <TabsTrigger value="rhythm">节奏</TabsTrigger>
        </TabsList>

        <TabsContent className="mt-0" value="color">
          <section className="rounded-xl border bg-card p-4 shadow-none md:p-5">
            <div>
              <h3 className="text-base font-semibold">状态与语义颜色</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                同一块里同时看到 badge 的状态语义和底层 token 颜色。
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {['处理中', '已完成', '待审核', '高风险', '草稿', '返修 x1'].map((label) => (
                <StatusBadge key={label} label={label} />
              ))}
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {semanticColors.slice(0, 12).map((item) => (
                <div className="rounded-lg bg-muted/35 p-3" key={item.name}>
                  <div className="flex items-center gap-3">
                    <span
                      className="size-9 rounded-md border border-border"
                      style={{ backgroundColor: item.hex }}
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{item.name}</p>
                      <p className="font-mono text-xs text-muted-foreground">{item.hex}</p>
                    </div>
                  </div>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">{item.usage}</p>
                </div>
              ))}
            </div>
          </section>
        </TabsContent>

        <TabsContent className="mt-0" value="type">
          <section className="rounded-xl border bg-card p-4 shadow-none md:p-5">
            <div>
              <h3 className="text-base font-semibold">字阶与字体</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                把标题、正文、说明和数字信息放进同一阅读层级中查看。
              </p>
            </div>
            <div className="mt-4 space-y-3">
              {typographyTokens.map((token) => (
                <div className="rounded-lg bg-muted/35 p-3" key={token.token}>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium">{token.name}</p>
                      <p className="font-mono text-xs text-muted-foreground">{token.token}</p>
                    </div>
                    <p className="font-mono text-xs text-muted-foreground">
                      {token.fontSize}/{token.lineHeight}px
                    </p>
                  </div>
                  <p
                    className="mt-3"
                    style={{
                      fontFamily: token.fontFamily,
                      fontSize: `${token.fontSize}px`,
                      lineHeight: `${token.lineHeight}px`,
                      fontWeight: token.fontWeight,
                    }}
                  >
                    旅拍管家正在把照片资产、状态判断和经营动作组织成更清晰的界面语言。
                  </p>
                </div>
              ))}
              <div className="grid gap-3 md:grid-cols-2">
                <div className="rounded-lg bg-muted/35 p-3">
                  <p className="text-xs text-muted-foreground">Sans</p>
                  <p className="mt-2 text-sm">用于页面标题、正文、标签与业务说明。</p>
                </div>
                <div className="rounded-lg bg-muted/35 p-3">
                  <p className="text-xs text-muted-foreground">Mono</p>
                  <p className="mt-2 font-mono text-sm">LP20260531-0184 / ROI 2.84x / ¥19,360</p>
                </div>
              </div>
            </div>
          </section>
        </TabsContent>

        <TabsContent className="mt-0" value="space">
          <section className="rounded-xl border bg-card p-4 shadow-none md:p-5">
            <div>
              <h3 className="text-base font-semibold">间距刻度</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                拆开查看常用 spacing token，快速感知模块留白与元素间距的尺度。
              </p>
            </div>
            <div className="mt-4 grid gap-3 lg:grid-cols-2">
              {spacingScale.map((item) => (
                <div className="rounded-lg bg-muted/35 p-3" key={item.token}>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium">{item.token}</p>
                      <p className="text-xs text-muted-foreground">推荐用于模块留白与元素间距</p>
                    </div>
                    <p className="font-mono text-xs text-muted-foreground">{item.value}px</p>
                  </div>
                  <div className="mt-4 flex items-center gap-4">
                    <div className="w-24 rounded-full bg-background px-3 py-2">
                      <div
                        className="h-2 rounded-full bg-primary"
                        style={{ width: `${Math.max(item.value * 4, 8)}px` }}
                      />
                    </div>
                    <div className="flex flex-wrap items-center" style={{ gap: `${item.value}px` }}>
                      <Badge variant="outline">照片资产</Badge>
                      <Badge variant="outline">订单推进</Badge>
                      <Button size="sm" variant="outline">
                        筛选
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </TabsContent>

        <TabsContent className="mt-0" value="rhythm">
          <div className="grid gap-4 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
            <section className="rounded-xl border bg-card p-4 shadow-none md:p-5">
              <div>
                <h3 className="text-base font-semibold">组件节奏</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  用区块内边距、标签间距和按钮组关系展示后台界面的密度节奏。
                </p>
              </div>
              <div className="mt-4 space-y-3">
                {spacingScale.slice(1).map((item) => (
                  <div className="rounded-lg bg-muted/35 p-3" key={item.token}>
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium">{item.token}</p>
                        <p className="text-xs text-muted-foreground">模块内节奏参考</p>
                      </div>
                      <p className="font-mono text-xs text-muted-foreground">{item.value}px</p>
                    </div>
                    <div
                      className="mt-3 rounded-lg bg-background px-3 py-3"
                      style={{ padding: `${item.value}px` }}
                    >
                      <div
                        className="flex flex-wrap items-center"
                        style={{ gap: `${item.value}px` }}
                      >
                        <Badge
                          style={{
                            backgroundColor: 'var(--brand-primary-soft)',
                            borderColor: 'var(--brand-primary-soft)',
                            color: 'var(--brand-primary)',
                          }}
                          variant="outline"
                        >
                          照片资产
                        </Badge>
                        <Badge variant="outline">订单推进</Badge>
                        <Button size="sm" variant="outline">
                          筛选
                        </Button>
                        <Button size="sm">继续处理</Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl border bg-card p-4 shadow-none md:p-5">
              <div>
                <h3 className="text-base font-semibold">圆角层级</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  不同圆角档位对应不同的组件气质，从结构件到沉浸式容器逐级展开。
                </p>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {radiusScale.map((item) => (
                  <div className="rounded-lg bg-muted/35 p-3" key={item.token}>
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-medium">{item.token}</p>
                      <p className="font-mono text-xs text-muted-foreground">
                        {item.value === 9999 ? 'full' : `${item.value}px`}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center gap-3">
                      <div
                        className="h-14 flex-1 bg-background"
                        style={{ borderRadius: item.value === 9999 ? '9999px' : `${item.value}px` }}
                      />
                      <Badge
                        className="border-border bg-background text-foreground"
                        style={{ borderRadius: item.value === 9999 ? '9999px' : `${item.value}px` }}
                        variant="outline"
                      >
                        {item.name}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </TabsContent>
      </Tabs>
    </section>
  )
}

function MerchantPreview() {
  const rows = [
    ['LP20260530-1842', '云南大理旅拍', '待上传', '¥4,862.70', '64 张底片'],
    ['LP20260529-0936', '海岸婚纱双人', '修图中', '¥8,416.20', '5 张大师'],
    ['LP20260528-7715', '古城亲子写真', '已完成', '¥2,934.50', '18 张精修'],
  ]

  return (
    <div className="grid gap-4 xl:grid-cols-[220px_minmax(0,1fr)_300px]">
      <aside className="hidden rounded-xl border border-border bg-card p-2 shadow-sm xl:block">
        {['经营概览', '订单中心', '照片资产', '生产工单', '二销策略', '财务结算'].map(
          (item, index) => (
            <button
              className="mb-1 flex h-9 w-full items-center gap-2 rounded-md border border-transparent px-3 text-left text-sm transition-colors hover:border-border hover:bg-muted/55 data-[active=true]:border-border data-[active=true]:bg-muted/70"
              key={item}
              data-active={index === 0}
              type="button"
            >
              <PanelLeft className="size-4" />
              <span className={index === 0 ? 'text-foreground' : 'text-muted-foreground'}>
                {item}
              </span>
            </button>
          ),
        )}
      </aside>
      <section className="min-w-0 space-y-4">
        <div className="grid gap-3 md:grid-cols-4">
          <MetricCard icon={<Banknote className="size-4" />} label="今日营收" value="¥38,472.6" />
          <MetricCard icon={<ClipboardCheck className="size-4" />} label="待处理" value="17" />
          <MetricCard icon={<LineChart className="size-4" />} label="二销 ROI" value="2.84x" />
          <MetricCard icon={<WalletCards className="size-4" />} label="可提现" value="¥92,618.3" />
        </div>
        <section className="overflow-hidden rounded-xl border bg-card">
          <div className="flex flex-row items-start justify-between gap-3 border-b border-border p-4">
            <div>
              <h3 className="text-base font-semibold">订单与照片资产队列</h3>
              <p className="mt-1 text-sm text-muted-foreground">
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
          <div className="p-0">
            <Table className="min-w-[720px]">
              <TableHeader>
                <TableRow>
                  <TableHead>订单</TableHead>
                  <TableHead>套餐</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead className="text-right">金额</TableHead>
                  <TableHead>资产</TableHead>
                  <TableHead className="text-right">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map(([order, product, status, amount, assets]) => (
                  <TableRow key={order}>
                    <TableCell className="font-mono text-xs">{order}</TableCell>
                    <TableCell>{product}</TableCell>
                    <TableCell>
                      <StatusBadge label={status} />
                    </TableCell>
                    <TableCell className="text-right font-mono">{amount}</TableCell>
                    <TableCell>{assets}</TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="ghost">
                        进入工单
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </section>
      </section>
      <AssetRail />
    </div>
  )
}

function CustomerPreview() {
  return (
    <div className="grid gap-5 lg:grid-cols-[360px_minmax(0,1fr)]">
      <Card className="mx-auto w-full max-w-[360px] rounded-[34px] p-3">
        <div className="overflow-hidden rounded-[26px] border border-border bg-card text-card-foreground">
          <div className="flex items-center justify-between px-4 py-3">
            <div>
              <p className="text-xs text-muted-foreground">大理洱海旅拍</p>
              <h3 className="text-base font-semibold">待确认选片</h3>
            </div>
            <StatusBadge label="待确认 18/15" />
          </div>
          <div className="grid grid-cols-2 gap-2 px-3 pb-24">
            {photoPrompts.map((prompt, index) => (
              <PhotoTile index={index} key={prompt} prompt={prompt} />
            ))}
          </div>
          <div className="sticky bottom-0 border-t border-border bg-background/95 p-3 backdrop-blur">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-muted-foreground">超出 3 张，当前阶梯 ¥48/张</p>
                <p className="font-mono text-lg font-semibold">待支付 ¥144.00</p>
              </div>
              <Button size="sm">确认选片</Button>
            </div>
          </div>
        </div>
      </Card>

      <section className="grid content-start gap-4 md:grid-cols-2">
        <GuidelineCard
          icon={<ImageIcon className="size-4" />}
          title="照片优先"
          lines={['照片占据主要面积', '大图预览使用深色背景', '操作层不遮挡主体']}
        />
        <GuidelineCard
          icon={<Banknote className="size-4" />}
          title="价格权益透明"
          lines={['套餐内/超额同屏可见', '阶梯变化短促反馈', '价格不做大红促销条']}
        />
        <GuidelineCard
          icon={<Sparkles className="size-4" />}
          title="大师精修价值"
          lines={['专家署名', 'before/after 对比', '修图思路文字说明']}
        />
        <GuidelineCard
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
    <section className="grid overflow-hidden rounded-xl border bg-card lg:grid-cols-[240px_minmax(0,1fr)_300px]">
      <aside className="border-b border-border p-4 lg:border-b-0 lg:border-r">
        <h3 className="text-sm font-semibold">反馈与版本</h3>
        <div className="mt-4 rounded-lg bg-muted/35 p-3">
          <StatusBadge label="返修 x1" />
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            降低面部锐化，加强天空层次，保留胶片颗粒。
          </p>
        </div>
        <div className="mt-4 space-y-3">
          {['原片导入', '大师初稿', '用户拒绝版本', '当前调整'].map((item, index) => (
            <div className="flex items-center gap-3" key={item}>
              <Badge className="size-7 justify-center rounded-md px-0 font-mono" variant="outline">
                {index + 1}
              </Badge>
              <div>
                <p className="text-sm">{item}</p>
                <p className="font-mono text-xs text-muted-foreground">20:{17 + index * 6}</p>
              </div>
            </div>
          ))}
        </div>
      </aside>
      <section className="min-h-[520px] p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs text-muted-foreground">任务 RT-58391</p>
            <h3 className="font-semibold">大理海景大师精修</h3>
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline">
              对比原片
            </Button>
            <Button size="sm">提交定稿</Button>
          </div>
        </div>
        <div className="mt-4 grid min-h-[420px] place-items-center rounded-xl bg-muted/25 p-4">
          <div className="relative aspect-[4/3] w-full max-w-3xl overflow-hidden rounded-md border border-border bg-background">
            <img
              alt="专家工作台照片预览"
              className="h-full w-full object-cover"
              src={createImageUrl(
                'destination wedding portrait on a seaside cliff, refined retouch-ready image, balanced sky details, realistic editorial photography, premium travel photo',
                'landscape_4_3',
              )}
            />
            <Badge className="absolute left-4 top-4" variant="secondary">
              当前显示：大师修图版本
            </Badge>
            <Badge className="absolute bottom-4 right-4" variant="outline">
              长按或快捷键 \ 对比原图
            </Badge>
          </div>
        </div>
      </section>
      <aside className="border-t border-border p-4 lg:border-l lg:border-t-0">
        <h3 className="text-sm font-semibold">语义控制台</h3>
        <div className="mt-4 space-y-3">
          {['降低锐化强度', '保留肤色通透', '增强天空层次'].map((item, index) => (
            <div
              className="flex items-center justify-between gap-3 rounded-lg bg-muted/35 p-3"
              key={item}
            >
              <span className="text-sm">{item}</span>
              <Badge variant={index === 0 ? 'default' : 'secondary'}>
                {index === 0 ? '已启用' : '建议'}
              </Badge>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-lg bg-muted/35 p-3">
          <Label htmlFor="semantic-command">语义指令</Label>
          <Input
            className="mt-2"
            defaultValue="按用户意见降低面部锐化，同时让天空更有层次。"
            id="semantic-command"
          />
        </div>
      </aside>
    </section>
  )
}

function PlatformPreview() {
  const rows = [
    ['WD-78219', '提现审核', '待审核', '¥21,480.60', '财务负责人'],
    ['QA-39108', '质量争议', '处理中', '返修 x2', '平台质检'],
    ['RC-64027', '风险预警', '高风险', '超时 31h', '运营负责人'],
    ['TS-20841', '任务调度', '待处理', '积压 14', '调度台'],
  ]

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
      <section className="overflow-hidden rounded-xl border bg-card">
        <div className="flex flex-row items-start justify-between gap-3 border-b border-border p-4">
          <div>
            <h3 className="text-base font-semibold">审核与风险队列</h3>
            <p className="mt-1 text-sm text-muted-foreground">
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
        <div className="p-0">
          <Table className="min-w-[760px]">
            <TableHeader>
              <TableRow>
                <TableHead>编号</TableHead>
                <TableHead>类型</TableHead>
                <TableHead>状态</TableHead>
                <TableHead className="text-right">对象</TableHead>
                <TableHead>责任方</TableHead>
                <TableHead className="text-right">动作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map(([id, type, status, object, owner]) => (
                <TableRow key={id}>
                  <TableCell className="font-mono text-xs">{id}</TableCell>
                  <TableCell>{type}</TableCell>
                  <TableCell>
                    <StatusBadge label={status} />
                  </TableCell>
                  <TableCell className="text-right font-mono">{object}</TableCell>
                  <TableCell>{owner}</TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="ghost">
                      处理
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>
      <section className="space-y-4">
        <GuidelineCard
          icon={<ShieldCheck className="size-4" />}
          title="风控分级"
          lines={['P0 / P1 / P2 分级清楚', '显示责任方与处理时限', '告警不覆盖工作流']}
        />
        <GuidelineCard
          icon={<Download className="size-4" />}
          title="高风险操作"
          lines={['冻结、拒绝、强制完成需二次确认', '财务动作展示资金方向', '处理后保留审计记录']}
        />
      </section>
    </div>
  )
}

function GrowthPreview() {
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
      <section className="relative min-h-[440px] overflow-hidden rounded-xl border bg-card p-5">
        <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Badge>二销复盘</Badge>
            <h3 className="mt-5 max-w-xl text-3xl font-semibold leading-tight md:text-5xl">
              大师精修让高意向照片转化提升 2.84x
            </h3>
            <p className="mt-4 max-w-lg text-sm leading-6 text-muted-foreground">
              用照片热力、收藏行为和支付转化解释策略，而不是只展示最终收入数字。
            </p>
          </div>
          <div className="grid gap-3">
            {photoPrompts.slice(0, 3).map((prompt, index) => (
              <figure className="overflow-hidden rounded-lg bg-muted/35" key={prompt}>
                <img
                  alt={`增长专题照片 ${index + 1}`}
                  className="h-28 w-full object-cover"
                  src={createImageUrl(prompt, 'landscape_16_9')}
                />
              </figure>
            ))}
          </div>
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          <MetricCard icon={<LineChart className="size-4" />} label="加购转化" value="28.4%" />
          <MetricCard icon={<Eye className="size-4" />} label="高停留照片" value="146" />
          <MetricCard icon={<Sparkles className="size-4" />} label="大师溢价" value="¥19,360" />
        </div>
      </section>
      <section className="space-y-4">
        <GuidelineCard
          icon={<Camera className="size-4" />}
          title="照片与数据并置"
          lines={[
            '先给结论，再展示证据',
            '照片热力墙辅助解释审美偏好',
            '只用于低频专题，不替代后台',
          ]}
        />
        <GuidelineCard
          icon={<Layers3 className="size-4" />}
          title="章节化叙事"
          lines={['非对称网格', '大图和数据故事组合', '结论必须有指标口径']}
        />
      </section>
    </div>
  )
}

function AssetRail() {
  const stages = [
    ['底片', '64 / 64', '已同步'],
    ['AI 初修', '处理中', '处理中'],
    ['标准精修', '12 / 18', '待处理'],
    ['大师精修', '3 / 5', '待确认'],
  ]

  return (
    <section className="rounded-xl border bg-card p-4">
      <div className="flex flex-row items-start justify-between gap-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold">照片资产轨道</h3>
            <p className="mt-1 text-sm text-muted-foreground">三层资产关系必须可见。</p>
          </div>
          <Clock3 className="size-4 text-muted-foreground" />
        </div>
      </div>
      <div className="mt-4 space-y-3">
        {stages.map(([label, value, status]) => (
          <div
            className="flex items-center justify-between gap-3 rounded-lg bg-muted/35 p-3"
            key={label}
          >
            <div>
              <p className="text-sm font-medium">{label}</p>
              <p className="font-mono text-xs text-muted-foreground">{value}</p>
            </div>
            <StatusBadge label={status} />
          </div>
        ))}
      </div>
    </section>
  )
}

function PhotoTile({ index, prompt }: { index: number; prompt: string }) {
  const selected = index === 0 || index === 2

  return (
    <div className="group relative overflow-hidden rounded-lg text-left">
      <img
        alt={`相册照片 ${index + 1}`}
        className="aspect-[3/4] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        src={createImageUrl(prompt, 'portrait_4_3')}
      />
      <Badge className="absolute left-2 top-2" variant={index % 3 === 0 ? 'default' : 'secondary'}>
        {index % 3 === 0 ? '大师' : index % 3 === 1 ? '精修' : '原片'}
      </Badge>
      {selected ? (
        <Badge className="absolute bottom-2 right-2" variant="default">
          已选
        </Badge>
      ) : null}
    </div>
  )
}

function MetricCard({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-muted/35 p-3">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">{label}</p>
        <span className="text-muted-foreground">{icon}</span>
      </div>
      <p className="mt-3 font-mono text-xl font-semibold">{value}</p>
    </div>
  )
}

function GuidelineCard({
  icon,
  lines,
  title,
}: {
  icon: ReactNode
  lines: string[]
  title: string
}) {
  return (
    <article className="rounded-xl bg-muted/35 p-4">
      <div className="flex items-center gap-2">
        <span className="text-primary">{icon}</span>
        <h3 className="text-base font-semibold">{title}</h3>
      </div>
      <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
        {lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </article>
  )
}
