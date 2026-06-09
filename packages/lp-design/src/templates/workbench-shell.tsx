import * as React from 'react'

import { useI18n } from '../i18n'
import { cn } from '../lib/utils'

type WorkbenchShellProps = React.HTMLAttributes<HTMLDivElement> & {
  /** 左侧导航区域。 */
  sidebar: React.ReactNode
  /** 顶部栏区域。 */
  header: React.ReactNode
  /** 面包屑区域。 */
  breadcrumb?: React.ReactNode
  /** 全局反馈区域。 */
  feedback?: React.ReactNode
  /** 主内容区域。 */
  children: React.ReactNode
}

/** 用于平台后台和商家桌面后台的 PC 工作台骨架模板。 */
function WorkbenchShell({
  breadcrumb,
  children,
  className,
  feedback,
  header,
  sidebar,
  ...props
}: WorkbenchShellProps) {
  const { t } = useI18n()

  return (
    <div
      className={cn('grid min-h-screen grid-cols-[16rem_1fr] bg-muted/30', className)}
      {...props}
    >
      <aside
        aria-label={t('workbench.navigation')}
        className="border-r bg-background"
        role="complementary"
      >
        {sidebar}
      </aside>
      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-30 border-b bg-background/95 px-5 py-3 backdrop-blur">
          {header}
        </header>
        {breadcrumb ? (
          <nav
            aria-label={t('breadcrumb.label')}
            className="border-b bg-background px-5 py-2 text-sm text-muted-foreground"
          >
            {breadcrumb}
          </nav>
        ) : null}
        {feedback ? (
          <div className="border-b bg-background px-5 py-2 text-sm" role="status">
            {feedback}
          </div>
        ) : null}
        <main className="min-w-0 flex-1 p-5">{children}</main>
      </div>
    </div>
  )
}

export { WorkbenchShell }
export type { WorkbenchShellProps }
