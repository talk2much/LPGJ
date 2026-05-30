import { type CSSProperties, useEffect, useState } from 'react'

import { type ThemeSemanticTokens, desktopThemeTokens, semanticThemeTokens } from '@lpgj/tokens'
import { type Theme } from '@lpgj/ui'

import { type EndpointVariant } from './design-schemes'

export type PreviewMode = 'light' | 'dark'

export type PreviewThemeTokens = {
  semantic: ThemeSemanticTokens
}

export type ColorMap = {
  Canvas: string
  Surface: string
  Ink: string
  MutedInk: string
  Line: string
  Accent: string
  Action: string
  ActionForeground: string
}

type PreviewStyle = CSSProperties & Record<`--${string}`, string>

function hasDesktopTheme(endpoint: EndpointVariant): endpoint is keyof typeof desktopThemeTokens {
  return endpoint === 'merchant' || endpoint === 'platform' || endpoint === 'expert'
}

export function getPreviewThemeTokens(
  endpoint: EndpointVariant,
  mode: PreviewMode,
): PreviewThemeTokens {
  const semantic = hasDesktopTheme(endpoint)
    ? desktopThemeTokens[endpoint][mode]
    : semanticThemeTokens[mode]

  return { semantic }
}

export function createPreviewColors(tokens: PreviewThemeTokens): ColorMap {
  const { semantic } = tokens

  return {
    Canvas: semantic.background,
    Surface: semantic.card,
    Ink: semantic.foreground,
    MutedInk: semantic.mutedForeground,
    Line: semantic.border,
    Accent: semantic.accent,
    Action: semantic.primary,
    ActionForeground: semantic.primaryForeground,
  }
}

export function createPreviewThemeStyle(
  semantic: ThemeSemanticTokens,
  mode: PreviewMode,
): CSSProperties {
  const style: PreviewStyle = {
    colorScheme: mode,
    '--radius': `${semantic.radius}px`,
    '--background': semantic.background,
    '--foreground': semantic.foreground,
    '--card': semantic.card,
    '--card-foreground': semantic.cardForeground,
    '--popover': semantic.popover,
    '--popover-foreground': semantic.popoverForeground,
    '--primary': semantic.primary,
    '--primary-foreground': semantic.primaryForeground,
    '--secondary': semantic.secondary,
    '--secondary-foreground': semantic.secondaryForeground,
    '--muted': semantic.muted,
    '--muted-foreground': semantic.mutedForeground,
    '--accent': semantic.accent,
    '--accent-foreground': semantic.accentForeground,
    '--destructive': semantic.destructive,
    '--destructive-foreground': semantic.destructiveForeground,
    '--border': semantic.border,
    '--input': semantic.input,
    '--ring': semantic.ring,
    '--surface-canvas': semantic.background,
    '--surface-panel': semantic.card,
    '--surface-panel-muted': semantic.muted,
    '--surface-elevated': semantic.card,
    '--surface-overlay': semantic.popover,
    '--text-primary': semantic.foreground,
    '--text-tertiary': semantic.mutedForeground,
    '--brand-primary': semantic.primary,
    '--brand-on-primary': semantic.primaryForeground,
    '--border-default': semantic.border,
    '--state-processing': semantic.primary,
    '--state-processing-soft': semantic.accent,
    '--state-success': '#0DB777',
    '--state-success-soft': '#E7F8F2',
    '--state-warning': '#FFA50C',
    '--state-warning-soft': '#FFF4E6',
    '--state-risk': semantic.destructive,
    '--state-risk-soft': '#FEE7EA',
  }

  return style
}

export function useResolvedThemeMode(theme: Theme): PreviewMode {
  const getMode = (): PreviewMode => {
    if (theme === 'light' || theme === 'dark') {
      return theme
    }

    if (typeof window === 'undefined') {
      return 'light'
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }

  const [mode, setMode] = useState<PreviewMode>(getMode)

  useEffect(() => {
    if (theme === 'light' || theme === 'dark') {
      setMode(theme)
      return undefined
    }

    if (typeof window === 'undefined') {
      setMode('light')
      return undefined
    }

    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const applyMode = () => {
      setMode(media.matches ? 'dark' : 'light')
    }

    applyMode()
    media.addEventListener('change', applyMode)

    return () => media.removeEventListener('change', applyMode)
  }, [theme])

  return mode
}
