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

import { apiClient } from './api'

function App() {
  const { data, isLoading, refetch } = apiClient.hello.getHello.useQuery(['hello'])
  const apiStatus = data?.body ? 'connected' : 'pending'

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-6">
        <header className="flex items-center justify-between border-b pb-5">
          <div>
            <h1 className="text-xl font-semibold tracking-normal">Admin Web</h1>
            <p className="mt-1 text-sm text-muted-foreground">后台管理入口</p>
          </div>
          <ModeToggle />
        </header>

        <section className="grid flex-1 place-items-center py-10">
          <Card className="w-full max-w-xl">
            <CardHeader>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <CardTitle>API 连接状态</CardTitle>
                  <CardDescription>当前页面保留原有 hello 接口探活能力。</CardDescription>
                </div>
                <Badge variant={apiStatus === 'connected' ? 'default' : 'secondary'}>
                  {apiStatus === 'connected' ? '已连接' : '待确认'}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Separator />
              <pre className="min-h-20 overflow-auto rounded-md border bg-muted p-3 text-sm text-muted-foreground">
                {isLoading ? '请求中...' : JSON.stringify(data?.body ?? null, null, 2)}
              </pre>
              <Button onClick={() => refetch()} variant="outline">
                重新检查
              </Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  )
}

export default App
