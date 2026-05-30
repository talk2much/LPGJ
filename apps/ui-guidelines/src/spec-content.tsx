import { useMemo } from 'react'

import {
  defaultColorTokens,
  fontTokens,
  radiusTokens,
  spacingTokens,
  themeColorTokens,
} from '@lpgj/tokens'
import { Badge, Button, Separator, Tooltip, TooltipContent, TooltipTrigger } from '@lpgj/ui'
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Layers3,
  PanelLeft,
  SlidersHorizontal,
} from 'lucide-react'

import {
  type DesignScheme,
  type EndpointVariant,
  designSchemes,
  endpointLabels,
} from './design-schemes'
import {
  type EndpointSpec,
  type SharedSpec,
  endpointFamilies,
  endpointSpecs,
  statusSamples,
} from './guidelines-data'
import { type ColorMap } from './preview-theme'
import { StatusBadge } from './status-display'

export function EndpointDirectory({
  activeEndpoint,
  onSelect,
}: {
  activeEndpoint: EndpointVariant
  onSelect: (endpoint: EndpointVariant) => void
}) {
  return (
    <section className="rounded-lg border bg-card p-4 shadow-sm">
      <div className="flex items-center gap-2">
        <SlidersHorizontal className="size-4 text-muted-foreground" />
        <h2 className="text-sm font-semibold">端级目录</h2>
      </div>
      <div className="mt-4 space-y-2">
        {endpointFamilies.map((family) => (
          <div className="rounded-md border bg-background p-3" key={family.id}>
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold">{family.title}</p>
              <Badge variant="outline">{family.endpoints.length} 个端</Badge>
            </div>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">{family.summary}</p>
            <div className="mt-3 space-y-2">
              {family.endpoints.map((item) => {
                const scheme = designSchemes.find((entry) => entry.variant === item)
                return (
                  <button
                    className="group w-full rounded-md border bg-card p-3 text-left transition-colors hover:bg-muted data-[active=true]:border-transparent data-[active=true]:bg-accent data-[active=true]:text-accent-foreground"
                    data-active={activeEndpoint === item}
                    key={item}
                    onClick={() => onSelect(item)}
                    type="button"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-semibold">{endpointLabels[item]}</p>
                      <Badge
                        className="group-data-[active=true]:border-transparent"
                        variant="outline"
                      >
                        {endpointSpecs[item].theme}
                      </Badge>
                    </div>
                    <p className="mt-1 text-xs leading-5 opacity-70">
                      {scheme?.tagline ?? endpointSpecs[item].summary}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function ReferenceSummary({
  onSelect,
  references,
  selectedId,
  spec,
}: {
  onSelect: (id: string) => void
  references: SharedSpec[]
  selectedId: string | null
  spec: EndpointSpec
}) {
  const selectedReference = references.find((item) => item.id === selectedId) ?? references[0]

  return (
    <section className="rounded-lg border bg-card p-4 shadow-sm">
      <div className="flex items-center gap-2">
        <Layers3 className="size-4 text-muted-foreground" />
        <h2 className="text-sm font-semibold">共享规范引用</h2>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">
        {spec.title} 不重复展示全部基础规则，只引用当前端实际依赖的共享规范。
      </p>
      <div className="mt-4 space-y-2">
        {references.map((item) => (
          <button
            className="w-full rounded-md border bg-background p-3 text-left transition-colors hover:bg-muted data-[active=true]:border-transparent data-[active=true]:bg-accent data-[active=true]:text-accent-foreground"
            data-active={selectedReference?.id === item.id}
            key={item.id}
            onClick={() => onSelect(item.id)}
            type="button"
          >
            <p className="text-sm font-semibold">{item.title}</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground data-[active=true]:text-accent-foreground/80">
              {item.summary}
            </p>
          </button>
        ))}
      </div>
      {selectedReference ? (
        <p className="mt-4 text-xs leading-5 text-muted-foreground">
          点击卡片后，右侧内容区会切换到对应规范定义。
        </p>
      ) : null}
    </section>
  )
}

export function SharedSpecContent({
  endpoint,
  reference,
}: {
  endpoint: EndpointVariant
  reference?: SharedSpec
}) {
  if (!reference) {
    return null
  }

  return (
    <section className="rounded-lg border bg-card p-4 shadow-sm md:p-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline">{endpointLabels[endpoint]}</Badge>
            <Badge variant="secondary">共享规范</Badge>
          </div>
          <h2 className="mt-3 text-2xl font-semibold tracking-normal md:text-3xl">
            {reference.title}
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
            {reference.summary}
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 xl:grid-cols-[minmax(0,1.1fr)_340px]">
        <div className="rounded-md border bg-background p-4">
          <h3 className="font-semibold">规范定义</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            {reference.bullets.map((line) => (
              <li className="flex items-start gap-3 rounded-md border bg-card p-3" key={line}>
                <span className="mt-1 size-2 rounded-full bg-primary/80" />
                <span className="leading-6">{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <div className="rounded-md border bg-background p-4">
            <h3 className="font-semibold">适用范围</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              该共享规范当前作用于“{endpointLabels[endpoint]}
              ”的规范页面，用来约束信息密度、交互状态和基础设计语言。
            </p>
          </div>
          <div className="rounded-md border bg-background p-4">
            <h3 className="font-semibold">使用方式</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>查看共享约束时，从左侧点击对应共享规范卡片。</li>
              <li>回到端级规范时，从左侧重新点击某个端入口。</li>
              <li>范例 Tab 仍保留当前端的真实界面示例，不跟随共享规范切换。</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export function DesignLookupPanel({ spec }: { spec: EndpointSpec }) {
  return (
    <section className="rounded-lg border bg-card p-4 shadow-sm">
      <div className="flex items-center gap-2">
        <PanelLeft className="size-4 text-muted-foreground" />
        <h2 className="text-sm font-semibold">设计规范查阅</h2>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">
        当前查看的是 {spec.title}，以下入口用于定位当前端对应的实现或文档。
      </p>
      <div className="mt-4 space-y-2">
        {spec.relatedApps.map((item) => (
          <div className="rounded-md border bg-background px-3 py-2" key={item}>
            <p className="truncate text-sm font-medium">{item}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function EndpointIntro({
  colors,
  scheme,
  spec,
}: {
  colors: ColorMap
  scheme: DesignScheme
  spec: EndpointSpec
}) {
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
              {spec.title}
            </Badge>
            <Badge
              style={{
                borderColor: colors.Line,
                background: colors.Accent,
              }}
              variant="outline"
            >
              {spec.theme}
            </Badge>
          </div>
          <h2 className="mt-5 max-w-3xl text-3xl font-semibold tracking-normal md:text-5xl">
            {spec.title}设计规范
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7" style={{ color: colors.MutedInk }}>
            {spec.summary}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {spec.relatedApps.map((item) => (
              <span
                className="rounded-md border px-2 py-1 text-xs"
                key={item}
                style={{ borderColor: colors.Line, color: colors.MutedInk }}
              >
                {item}
              </span>
            ))}
          </div>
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

export function FoundationOverview({ endpoint }: { endpoint: EndpointVariant }) {
  const desktopEndpoint =
    endpoint === 'merchant' || endpoint === 'platform' || endpoint === 'expert'
  const colorItems = useMemo(
    () => (desktopEndpoint ? themeColorTokens[endpoint] : defaultColorTokens),
    [desktopEndpoint, endpoint],
  )

  return (
    <section className="rounded-lg border bg-card p-4 shadow-sm md:p-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <h2 className="text-lg font-semibold">基础 Tokens</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            当前端是“{endpointLabels[endpoint]}”，这里直接展示 `tokens.json` 中当前端实际使用的
            token，按颜色、字体、间距、圆角四组查看。
          </p>
        </div>
        <Badge variant="outline">{desktopEndpoint ? '端级 Token 视图' : 'Token 视图'}</Badge>
      </div>

      <div className="mt-4 space-y-4">
        <div className="rounded-md border bg-background p-4">
          <h3 className="font-semibold">颜色</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            当前展示的是当前端实际使用的颜色 token，全量保留真实 token 名，例如
            `text-primary`、`surface-canvas`、`brand-primary`。
          </p>
          <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {colorItems.map((item) => (
              <div className="rounded-md border bg-card p-3" key={item.name}>
                <div className="flex items-center gap-3">
                  <span
                    className="size-10 rounded-md border"
                    style={{ background: item.hex, borderColor: 'var(--border)' }}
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
        </div>

        <div className="rounded-md border bg-background p-4">
          <h3 className="font-semibold">字体</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            展示真实字体相关 token，包括字体族、字号、行高和字重。
          </p>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {fontTokens.map((item) => (
              <div className="rounded-md border bg-card p-3" key={item.name}>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium">{item.name}</p>
                    <p className="font-mono text-xs text-muted-foreground">{item.value}</p>
                  </div>
                  <p className="text-xs text-muted-foreground">font token</p>
                </div>
                <p
                  className="mt-3"
                  style={{
                    fontFamily: item.name.startsWith('font-family-')
                      ? item.value
                      : 'var(--font-family-sans)',
                    fontSize: item.name.startsWith('font-size-') ? item.value : '14px',
                    lineHeight: item.name.startsWith('line-height-') ? item.value : '22px',
                    fontWeight: item.name.startsWith('font-weight-') ? item.value : '400',
                  }}
                >
                  旅拍管家基础文字样式
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 xl:grid-cols-2">
          <DimensionScaleCard
            description="直接展示 token 源中的 `space-*`，表格、工具栏、筛选器和详情面板共用同一节奏。"
            title="间距"
            tokens={spacingTokens}
            variant="spacing"
          />
          <DimensionScaleCard
            description="直接展示 token 源中的 `radius-*`，基础圆角默认使用 6px，其余档位保留给组件和业务场景扩展。"
            title="圆角"
            tokens={radiusTokens}
            variant="radius"
          />
        </div>
      </div>
    </section>
  )
}

export function ComponentLanguage({
  colors,
  scheme,
  spec,
}: {
  colors: ColorMap
  scheme: DesignScheme
  spec: EndpointSpec
}) {
  return (
    <section className="rounded-lg border bg-card p-4 shadow-sm md:p-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <h2 className="text-lg font-semibold">组件语言与禁用项</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {spec.title}只展开当前端真正需要遵守的组件语言、状态表达和禁用项。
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
            {statusSamples.map(([, label]) => (
              <StatusBadge key={label} label={label} />
            ))}
          </div>
          <Separator className="my-4" />
          <div className="grid gap-3 md:grid-cols-3">
            <Button
              style={{
                background: colors.Action,
                borderColor: colors.Action,
                color: colors.ActionForeground,
              }}
            >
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
          <h3 className="font-semibold">当前端关键规则</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {spec.rules.map((item) => (
              <li className="flex items-start gap-2" key={item}>
                <span
                  className="mt-1 size-1.5 rounded-full"
                  style={{ background: colors.Accent }}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Separator className="my-4" />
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

function SpecLine({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs opacity-65">{label}</p>
      <p className="mt-1 font-medium">{value}</p>
    </div>
  )
}

function DimensionScaleCard({
  description,
  title,
  tokens,
  variant,
}: {
  description: string
  title: string
  tokens: { name: string; token: string; value: number }[]
  variant: 'spacing' | 'radius'
}) {
  return (
    <div className="rounded-md border bg-background p-4">
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      <div className="mt-4 space-y-3">
        {tokens.map((item) => (
          <div className="rounded-md border bg-card p-3" key={item.token}>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium">{item.name}</p>
                <p className="font-mono text-xs text-muted-foreground">{item.token}</p>
              </div>
              <p className="font-mono text-xs text-muted-foreground">{item.value}px</p>
            </div>
            <div className="mt-3">
              {variant === 'spacing' ? (
                <div className="flex items-center gap-3">
                  <div
                    className="h-2 rounded-full bg-primary/85"
                    style={{ width: `${Math.max(item.value * 3, 8)}px` }}
                  />
                  <span className="text-xs text-muted-foreground">
                    推荐用于内边距、栅格和按钮间距
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <div
                    className="size-10 border bg-muted"
                    style={{ borderColor: 'var(--border)', borderRadius: `${item.value}px` }}
                  />
                  <span className="text-xs text-muted-foreground">
                    推荐用于卡片、输入框和标签圆角
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
