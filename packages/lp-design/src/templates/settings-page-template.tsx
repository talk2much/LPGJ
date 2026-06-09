import * as React from 'react'

import { useI18n } from '../i18n'
import { cn } from '../lib/utils'

type SettingsPageTemplateProps = React.HTMLAttributes<HTMLDivElement> & {
  /** 页面标题。 */
  title: string
  /** 页面说明。 */
  description?: React.ReactNode
  /** 设置分组导航。 */
  navigation?: React.ReactNode
  /** 设置表单内容。 */
  content: React.ReactNode
  /** 帮助说明。 */
  help?: React.ReactNode
  /** 保存栏或固定操作区。 */
  actionBar?: React.ReactNode
  /** 是否存在未保存修改。 */
  dirty?: boolean
}

/** 用于售卖管理、系统设置、店铺信息和账号安全页面组织配置分组的模板。 */
function SettingsPageTemplate({
  actionBar,
  className,
  content,
  description,
  dirty = false,
  help,
  navigation,
  title,
  ...props
}: SettingsPageTemplateProps) {
  const { t } = useI18n()

  return (
    <div className={cn('space-y-4', className)} {...props}>
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-normal">{title}</h1>
        {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
        {dirty ? <p className="text-sm text-amber-600">{t('settings.unsavedChanges')}</p> : null}
      </header>
      <div className="grid gap-4 lg:grid-cols-[16rem_minmax(0,1fr)]">
        {navigation ? (
          <aside className="rounded-md border bg-background p-3">{navigation}</aside>
        ) : null}
        <main className="rounded-md border bg-background p-4">{content}</main>
      </div>
      {help ? (
        <aside className="rounded-md border bg-muted/30 p-4 text-sm text-muted-foreground">
          {help}
        </aside>
      ) : null}
      {actionBar}
    </div>
  )
}

export { SettingsPageTemplate }
export type { SettingsPageTemplateProps }
