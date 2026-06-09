import { Monitor, Moon, Sun } from 'lucide-react'

import { Button } from '../base/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../base/dropdown-menu'
import { useI18n } from '../i18n'
import { useTheme } from './theme-provider'

export function ModeToggle() {
  const { t } = useI18n()
  const { setTheme, theme } = useTheme()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button aria-label={t('theme.toggle')} size="icon" variant="outline">
          <Sun className="size-4 rotate-0 scale-100 transition-transform dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute size-4 rotate-90 scale-0 transition-transform dark:rotate-0 dark:scale-100" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem aria-selected={theme === 'light'} onClick={() => setTheme('light')}>
          <Sun className="mr-2 size-4" />
          {t('theme.light')}
        </DropdownMenuItem>
        <DropdownMenuItem aria-selected={theme === 'dark'} onClick={() => setTheme('dark')}>
          <Moon className="mr-2 size-4" />
          {t('theme.dark')}
        </DropdownMenuItem>
        <DropdownMenuItem aria-selected={theme === 'system'} onClick={() => setTheme('system')}>
          <Monitor className="mr-2 size-4" />
          {t('theme.system')}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
