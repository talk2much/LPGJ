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

function App() {
  const { t } = useI18n()

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-6">
        <header className="flex items-center justify-between border-b pb-5">
          <div>
            <h1 className="text-xl font-semibold tracking-normal">{t('merchant.shell.title')}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{t('merchant.shell.subtitle')}</p>
          </div>
          <ModeToggle />
        </header>

        <section className="grid flex-1 place-items-center py-10">
          <Card className="w-full max-w-xl">
            <CardHeader>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <CardTitle>{t('merchant.card.title')}</CardTitle>
                  <CardDescription>{t('merchant.card.description')}</CardDescription>
                </div>
                <Badge variant="outline">{t('merchant.card.badge')}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Separator />
              <div className="rounded-md border bg-muted p-3 text-sm text-muted-foreground">
                {t('merchant.card.body')}
              </div>
              <Button variant="outline">{t('merchant.card.cta')}</Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  )
}

export default App
