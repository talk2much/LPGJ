import { Badge, Button, Card, CardContent, CardHeader, CardTitle } from '@lpgj/lp-design'

import { platformCards } from '../../fixtures/platform-prototypes'

type DemoOverviewProps = {
  navigate: (path: string) => void
}

function DemoOverview({ navigate }: DemoOverviewProps) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 py-6">
      <header className="border-b pb-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Product Demo</p>
            <h1 className="mt-2 text-2xl font-semibold tracking-normal">产品 Demo 平台原型</h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
              从一个入口进入不同产品平台，评审完整壳层、导航、页面结构和关键交互。首版启用商家工作台与平台
              Web 管理。
            </p>
          </div>
          <Badge variant="outline">fixtures only</Badge>
        </div>
      </header>

      <main className="grid flex-1 content-start gap-4 py-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <section aria-label="产品平台" className="grid gap-4 md:grid-cols-2">
          {platformCards.map((platform) => {
            const isEnabled = platform.status === '可进入' && platform.route

            return (
              <article aria-label={platform.title} key={platform.id}>
                <Card className="h-full overflow-hidden rounded-md">
                  <div className="relative h-28 overflow-hidden border-b p-4">
                    <img
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full object-cover"
                      src={platform.backgroundSrc}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/72 to-background/20" />
                    <div className="relative z-10 flex h-full items-end justify-between gap-3">
                      <div>
                        <p className="text-xs font-medium text-muted-foreground">
                          {platform.subtitle}
                        </p>
                        <p className="mt-2 text-xl font-semibold">{platform.visualLabel}</p>
                      </div>
                      <Badge variant={isEnabled ? 'default' : 'outline'}>{platform.status}</Badge>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle>{platform.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="min-h-12 text-sm leading-6 text-muted-foreground">
                      {platform.description}
                    </p>
                    {isEnabled ? (
                      <Button onClick={() => navigate(platform.route!)}>
                        进入{platform.title}
                      </Button>
                    ) : (
                      <Button disabled variant="outline">
                        暂未开放
                      </Button>
                    )}
                  </CardContent>
                </Card>
              </article>
            )
          })}
        </section>

        <aside className="rounded-md border bg-background p-4">
          <h2 className="text-base font-semibold">Demo 边界</h2>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">
            <li>平台级原型集合，不再以单条业务旅程作为首页入口。</li>
            <li>所有交互只更新本地 demo store，不调用真实 API。</li>
            <li>小程序与专家工作台首版仅展示端定位和规划状态。</li>
          </ul>
        </aside>
      </main>
    </div>
  )
}

export { DemoOverview }
