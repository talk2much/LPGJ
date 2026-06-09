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
  useI18n,
} from '@lpgj/lp-design'

import { apiClient } from './api'

function App() {
  const { t } = useI18n()
  const { data, isLoading, refetch } = apiClient.hello.getHello.useQuery(['hello'])
  const apiStatus = data?.body ? 'connected' : 'pending'

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-6">
        <header className="flex items-center justify-between border-b pb-5">
          <div>
            <h1 className="text-xl font-semibold tracking-normal">{t('admin.shell.title')}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{t('admin.shell.subtitle')}</p>
          </div>
          <ModeToggle />
        </header>

        <section className="grid flex-1 place-items-center py-10">
          <Card className="w-full max-w-xl">
            <CardHeader>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <CardTitle>{t('admin.api.title')}</CardTitle>
                  <CardDescription>{t('admin.api.description')}</CardDescription>
                </div>
                <Badge variant={apiStatus === 'connected' ? 'default' : 'secondary'}>
                  {apiStatus === 'connected' ? t('admin.api.connected') : t('admin.api.pending')}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Separator />
              <pre className="min-h-20 overflow-auto rounded-md border bg-muted p-3 text-sm text-muted-foreground">
                {isLoading ? t('admin.api.loading') : JSON.stringify(data?.body ?? null, null, 2)}
              </pre>
              <Button onClick={() => refetch()} variant="outline">
                {t('admin.api.refresh')}
              </Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  )
}

export default App
