import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { I18nProvider } from '../i18n/i18n-provider'
import { ModeToggle } from './mode-toggle'
import { ThemeProvider, useTheme } from './theme-provider'

function installMatchMedia(matches = false) {
  const listeners = new Set<(event: MediaQueryListEvent) => void>()
  const mediaQueryList = {
    addEventListener: vi.fn((_event: string, listener: (event: MediaQueryListEvent) => void) => {
      listeners.add(listener)
    }),
    dispatch(matches: boolean) {
      mediaQueryList.matches = matches
      for (const listener of listeners) {
        listener({ matches } as MediaQueryListEvent)
      }
    },
    matches,
    media: '(prefers-color-scheme: dark)',
    removeEventListener: vi.fn((_event: string, listener: (event: MediaQueryListEvent) => void) => {
      listeners.delete(listener)
    }),
  }

  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => mediaQueryList),
  )

  return mediaQueryList
}

function ThemeProbe() {
  const { setTheme, theme } = useTheme()

  return (
    <>
      <span>当前主题：{theme}</span>
      <button onClick={() => setTheme('dark')} type="button">
        切换深色
      </button>
    </>
  )
}

describe('ThemeProvider', () => {
  it('reads stored theme, applies it to the document, and persists updates', async () => {
    const user = userEvent.setup()
    installMatchMedia(false)
    window.localStorage.setItem('test-theme', 'light')

    render(
      <ThemeProvider storageKey="test-theme">
        <ThemeProbe />
      </ThemeProvider>,
    )

    expect(screen.getByText('当前主题：light')).toBeVisible()
    expect(document.documentElement).toHaveClass('light')

    await user.click(screen.getByRole('button', { name: '切换深色' }))

    expect(window.localStorage.getItem('test-theme')).toBe('dark')
    expect(document.documentElement).toHaveClass('dark')
  })

  it('falls back to default theme when storage read fails and still updates current session', async () => {
    const user = userEvent.setup()
    installMatchMedia(false)
    const getItem = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('storage unavailable')
    })
    const setItem = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('storage unavailable')
    })

    render(
      <ThemeProvider defaultTheme="light" storageKey="blocked-theme">
        <ThemeProbe />
      </ThemeProvider>,
    )

    expect(screen.getByText('当前主题：light')).toBeVisible()

    await user.click(screen.getByRole('button', { name: '切换深色' }))

    expect(screen.getByText('当前主题：dark')).toBeVisible()
    expect(document.documentElement).toHaveClass('dark')

    getItem.mockRestore()
    setItem.mockRestore()
  })

  it('updates system theme when the media query changes', () => {
    const media = installMatchMedia(false)

    render(
      <ThemeProvider defaultTheme="system" storageKey="system-theme">
        <ThemeProbe />
      </ThemeProvider>,
    )

    expect(document.documentElement).toHaveClass('light')

    media.dispatch(true)

    expect(document.documentElement).toHaveClass('dark')
  })

  it('throws when useTheme is used outside ThemeProvider', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined)

    expect(() => render(<ThemeProbe />)).toThrow('useTheme must be used within a ThemeProvider')

    consoleError.mockRestore()
  })

  it('uses localized menu labels from the i18n provider', async () => {
    const user = userEvent.setup()
    installMatchMedia(false)

    render(
      <I18nProvider locale="en-US">
        <ThemeProvider defaultTheme="light" storageKey="toggle-theme-en">
          <ModeToggle />
        </ThemeProvider>
      </I18nProvider>,
    )

    await user.click(screen.getByRole('button', { name: 'Switch color mode' }))
    await user.click(screen.getByRole('menuitem', { name: /Dark/ }))
    expect(document.documentElement).toHaveClass('dark')
  })
})

describe('ModeToggle', () => {
  it('switches between light, dark, and system themes from the menu', async () => {
    const user = userEvent.setup()
    installMatchMedia(false)

    render(
      <ThemeProvider defaultTheme="light" storageKey="toggle-theme">
        <ModeToggle />
      </ThemeProvider>,
    )

    await user.click(screen.getByRole('button', { name: '切换颜色模式' }))
    await user.click(screen.getByRole('menuitem', { name: /深色/ }))
    expect(document.documentElement).toHaveClass('dark')

    await user.click(screen.getByRole('button', { name: '切换颜色模式' }))
    await user.click(screen.getByRole('menuitem', { name: /跟随系统/ }))
    expect(window.localStorage.getItem('toggle-theme')).toBe('system')
    expect(document.documentElement).toHaveClass('light')
  })
})
