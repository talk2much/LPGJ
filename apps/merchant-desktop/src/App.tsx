import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ModeToggle,
  Separator,
} from '@lpgj/lp-design'

function App() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-6">
        <header className="flex items-center justify-between border-b pb-5">
          <div>
            <h1 className="text-xl font-semibold tracking-normal">商户桌面端</h1>
            <p className="mt-1 text-sm text-muted-foreground">PC 客户端基础壳层</p>
          </div>
          <ModeToggle />
        </header>

        <section className="grid flex-1 place-items-center py-10">
          <Card className="w-full max-w-xl">
            <CardHeader>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <CardTitle>桌面端已接入共享 UI</CardTitle>
                  <CardDescription>
                    当前页面用于验证 Electron renderer、Tailwind 和主题切换。
                  </CardDescription>
                </div>
                <Badge variant="outline">Electron</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Separator />
              <div className="rounded-md border bg-muted p-3 text-sm text-muted-foreground">
                后续业务页面优先从 @lpgj/lp-design 复用组件，避免各端重复维护 UI 基础设施。
              </div>
              <Button variant="outline">准备接入业务功能</Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  )
}

export default App
