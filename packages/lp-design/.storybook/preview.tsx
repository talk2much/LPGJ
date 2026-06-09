import type { ReactNode } from 'react'

import { type ThemeSemanticTokens, desktopThemeTokens, semanticThemeTokens } from '@lpgj/tokens'
import { withThemeByClassName } from '@storybook/addon-themes'
import type { Preview } from '@storybook/react-vite'

import '../src/styles/base.css'
import './preview.css'

type ThemePreset = 'base' | 'merchant' | 'platform' | 'expert'
type ThemeMode = 'light' | 'dark'

const themeTokenEntries: Array<[keyof ThemeSemanticTokens, `--${string}`]> = [
  ['background', '--background'],
  ['foreground', '--foreground'],
  ['card', '--card'],
  ['cardForeground', '--card-foreground'],
  ['popover', '--popover'],
  ['popoverForeground', '--popover-foreground'],
  ['primary', '--primary'],
  ['primaryForeground', '--primary-foreground'],
  ['secondary', '--secondary'],
  ['secondaryForeground', '--secondary-foreground'],
  ['muted', '--muted'],
  ['mutedForeground', '--muted-foreground'],
  ['accent', '--accent'],
  ['accentForeground', '--accent-foreground'],
  ['destructive', '--destructive'],
  ['destructiveForeground', '--destructive-foreground'],
  ['border', '--border'],
  ['input', '--input'],
  ['ring', '--ring'],
]

function resolveThemeTokens(themePreset: ThemePreset, themeMode: ThemeMode) {
  if (themePreset === 'base') {
    return semanticThemeTokens[themeMode]
  }

  return desktopThemeTokens[themePreset][themeMode]
}

function StoryShell({
  children,
  themeMode,
  themePreset,
}: {
  children: ReactNode
  themeMode: ThemeMode
  themePreset: ThemePreset
}) {
  if (typeof document !== 'undefined') {
    const root = document.documentElement
    const tokens = resolveThemeTokens(themePreset, themeMode)

    root.classList.remove('light', 'dark')
    root.classList.add(themeMode)
    root.style.colorScheme = themeMode

    for (const [tokenKey, cssVar] of themeTokenEntries) {
      root.style.setProperty(cssVar, tokens[tokenKey])
    }

    root.style.setProperty('--radius', `${tokens.radius}px`)
    root.style.setProperty(
      '--storybook-preview-bg',
      themeMode === 'dark' ? tokens.background : '#ffffff',
    )
    root.style.setProperty(
      '--storybook-preview-fg',
      themeMode === 'dark' ? tokens.foreground : '#0f172a',
    )
  }

  return (
    <div
      className="w-full p-6 transition-colors"
      style={{
        backgroundColor: 'var(--storybook-preview-bg, #ffffff)',
        color: 'var(--storybook-preview-fg, #0f172a)',
      }}
    >
      {children}
    </div>
  )
}

const preview: Preview = {
  globalTypes: {
    themePreset: {
      description: 'UI 主题预设',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: [
          { value: 'base', title: 'Base' },
          { value: 'merchant', title: 'Merchant' },
          { value: 'platform', title: 'Platform' },
          { value: 'expert', title: 'Expert' },
        ],
      },
    },
    themeMode: {
      description: '亮暗模式',
      toolbar: {
        title: 'Mode',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
      },
    },
  },
  decorators: [
    withThemeByClassName({
      themes: {
        light: '',
        dark: 'dark',
      },
      defaultTheme: 'light',
      parentSelector: 'html',
    }),
    (Story, context) => (
      <StoryShell
        themeMode={(context.globals.themeMode as ThemeMode | undefined) ?? 'light'}
        themePreset={(context.globals.themePreset as ThemePreset | undefined) ?? 'base'}
      >
        <Story />
      </StoryShell>
    ),
  ],
  parameters: {
    layout: 'padded',
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: {
        order: ['Foundation', 'Components'],
      },
    },
  },
  initialGlobals: {
    themeMode: 'light',
    themePreset: 'base',
  },
  tags: ['autodocs'],
}

export default preview
