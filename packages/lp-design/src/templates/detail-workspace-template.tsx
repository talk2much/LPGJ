import * as React from 'react'

import { useI18n } from '../i18n'
import { cn } from '../lib/utils'

type DetailWorkspaceTemplateProps = React.HTMLAttributes<HTMLDivElement> & {
  /** 详情页标题。 */
  title: string
  /** 面包屑区域。 */
  breadcrumb?: React.ReactNode
  /** 摘要区域。 */
  summary?: React.ReactNode
  /** 分区或标签页导航。 */
  sections?: React.ReactNode
  /** 主内容区域。 */
  content: React.ReactNode
  /** 右侧上下文区域。 */
  aside?: React.ReactNode
  /** 固定操作区域。 */
  actionBar?: React.ReactNode
  /** 错误态内容。 */
  errorState?: React.ReactNode
}

/** 用于订单、商户、专家、相册等详情页组织摘要、分区和右侧上下文的模板。 */
function DetailWorkspaceTemplate({
  actionBar,
  aside,
  breadcrumb,
  className,
  content,
  errorState,
  sections,
  summary,
  title,
  ...props
}: DetailWorkspaceTemplateProps) {
  const { t } = useI18n()

  return (
    <div className={cn('space-y-4', className)} {...props}>
      {breadcrumb ? <nav aria-label={t('breadcrumb.label')}>{breadcrumb}</nav> : null}
      <header className="space-y-3">
        <h1 className="text-2xl font-semibold tracking-normal">{title}</h1>
        {summary ? <div className="rounded-md border bg-background p-4">{summary}</div> : null}
      </header>
      {sections ? <div className="rounded-md border bg-background p-2">{sections}</div> : null}
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <main className="min-w-0 rounded-md border bg-background p-4">{errorState ?? content}</main>
        {aside ? <aside className="rounded-md border bg-background p-4">{aside}</aside> : null}
      </div>
      {actionBar}
    </div>
  )
}

export { DetailWorkspaceTemplate }
export type { DetailWorkspaceTemplateProps }
