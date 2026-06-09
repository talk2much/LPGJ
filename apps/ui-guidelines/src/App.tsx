import { useMemo, useState } from 'react'

import {
  Badge,
  ModeToggle,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TooltipProvider,
  useTheme,
} from '@lpgj/lp-design'

import {
  type DesignScheme,
  type EndpointVariant,
  defaultScheme,
  designSchemes,
} from './design-schemes'
import { endpointSpecs, sharedSpecs } from './guidelines-data'
import { EndpointPreview } from './preview-content'
import {
  createPreviewColors,
  createPreviewThemeStyle,
  getPreviewThemeTokens,
  resolveEndpointPreviewMode,
  useResolvedThemeMode,
} from './preview-theme'
import {
  ComponentLanguage,
  EndpointDirectory,
  EndpointIntro,
  EndpointReferencePanel,
  FoundationOverview,
} from './spec-content'

function App() {
  const { theme } = useTheme()
  const [endpoint, setEndpoint] = useState<EndpointVariant>('merchant')
  const [contentTab, setContentTab] = useState<'spec' | 'examples'>('spec')
  const resolvedMode = useResolvedThemeMode(theme)
  const endpointPreviewMode = useMemo(
    () => resolveEndpointPreviewMode(endpoint, resolvedMode),
    [endpoint, resolvedMode],
  )
  const activeScheme = useMemo<DesignScheme>(
    () => designSchemes.find((scheme) => scheme.variant === endpoint) ?? defaultScheme,
    [endpoint],
  )
  const activeSpec = endpointSpecs[endpoint]
  const referencedSpecs = useMemo(
    () => activeSpec.sharedSpecIds.map((id) => sharedSpecs[id]).filter(Boolean),
    [activeSpec],
  )

  const previewThemeTokens = useMemo(
    () => getPreviewThemeTokens(endpoint, endpointPreviewMode),
    [endpoint, endpointPreviewMode],
  )
  const colors = useMemo(() => createPreviewColors(previewThemeTokens), [previewThemeTokens])
  const previewThemeStyle = useMemo(
    () => createPreviewThemeStyle(endpoint, previewThemeTokens.semantic, endpointPreviewMode),
    [endpoint, previewThemeTokens, endpointPreviewMode],
  )

  return (
    <TooltipProvider>
      <main className="h-screen overflow-hidden bg-background text-foreground">
        <header className="sticky top-0 z-20 border-b bg-background/88 backdrop-blur supports-[backdrop-filter]:bg-background/78">
          <div className="mx-auto flex w-full max-w-[1500px] items-center justify-between gap-4 px-5 py-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline">UI Guidelines</Badge>
                <Badge variant="secondary">按端拆分</Badge>
              </div>
              <h1 className="mt-2 text-xl font-semibold tracking-normal md:text-2xl">
                旅拍管家 UI 规范可视化
              </h1>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <ModeToggle />
            </div>
          </div>
        </header>

        <div className="mx-auto grid h-[calc(100vh-81px)] w-full max-w-[1500px] gap-5 overflow-hidden px-5 py-5 xl:grid-cols-[240px_minmax(0,1fr)]">
          <aside className="flex h-full min-h-0 flex-col overflow-y-auto pr-1">
            <EndpointDirectory
              activeEndpoint={endpoint}
              onSelect={(nextEndpoint) => {
                setEndpoint(nextEndpoint)
              }}
            />
          </aside>

          <section className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden rounded-lg border bg-card shadow-sm">
            <Tabs
              className="flex h-full min-h-0 flex-col"
              onValueChange={(value) => setContentTab(value as 'spec' | 'examples')}
              value={contentTab}
            >
              <div className="border-b px-4 py-3 md:px-5" style={{ borderColor: colors.Line }}>
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-sm font-semibold">{activeSpec.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {contentTab === 'spec'
                        ? activeSpec.summary
                        : `查看 ${activeSpec.title} 的界面范例与 token 预览。`}
                    </p>
                  </div>
                  <TabsList className="h-auto">
                    <TabsTrigger value="spec">规范</TabsTrigger>
                    <TabsTrigger value="examples">范例</TabsTrigger>
                  </TabsList>
                </div>
              </div>

              <div className="min-h-0 flex-1">
                <TabsContent
                  className="mt-0 h-full min-h-0 overflow-y-auto data-[state=inactive]:hidden"
                  value="spec"
                >
                  <div className="flex min-h-full flex-col gap-5 p-4 md:p-5">
                    <EndpointIntro colors={colors} scheme={activeScheme} spec={activeSpec} />
                    <EndpointReferencePanel references={referencedSpecs} spec={activeSpec} />
                    <FoundationOverview endpoint={endpoint} />
                    <ComponentLanguage colors={colors} scheme={activeScheme} spec={activeSpec} />
                  </div>
                </TabsContent>

                <TabsContent
                  className="mt-0 h-full min-h-0 overflow-y-auto data-[state=inactive]:hidden"
                  value="examples"
                >
                  <div className="flex min-h-full flex-col gap-5 p-4 md:p-5">
                    <EndpointPreview
                      endpoint={endpoint}
                      scheme={activeScheme}
                      themeStyle={previewThemeStyle}
                    />
                  </div>
                </TabsContent>
              </div>
            </Tabs>
          </section>
        </div>
      </main>
    </TooltipProvider>
  )
}

export default App
