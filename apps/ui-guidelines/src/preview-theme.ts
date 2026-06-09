import { type CSSProperties, useEffect, useState } from 'react'

import { type Theme } from '@lpgj/lp-design'
import { type ThemeSemanticTokens, desktopThemeTokens, semanticThemeTokens } from '@lpgj/tokens'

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

type PreviewStateTokens = {
  processing: string
  processingSoft: string
  success: string
  successSoft: string
  warning: string
  warningSoft: string
  risk: string
  riskSoft: string
}

const semanticStateTokens: Record<PreviewMode, PreviewStateTokens> = {
  light: {
    processing: '#137FEC',
    processingSoft: '#E7F2FD',
    success: '#0DB777',
    successSoft: '#E7F8F2',
    warning: '#FFA50C',
    warningSoft: '#FFF4E6',
    risk: '#F94F62',
    riskSoft: '#FEE7EA',
  },
  dark: {
    processing: '#4DA3F4',
    processingSoft: '#14335F',
    success: '#34D399',
    successSoft: '#0F2E25',
    warning: '#F6C85F',
    warningSoft: '#362509',
    risk: '#FB7185',
    riskSoft: '#3A1420',
  },
}

const desktopStateTokens: Record<
  keyof typeof desktopThemeTokens,
  Record<PreviewMode, PreviewStateTokens>
> = {
  merchant: {
    light: {
      processing: '#137FEC',
      processingSoft: '#E8F3FF',
      success: '#12A66A',
      successSoft: '#E7F8F2',
      warning: '#E1B23D',
      warningSoft: '#F7EDD9',
      risk: '#E45468',
      riskSoft: '#FEE7EA',
    },
    dark: {
      processing: '#6CB6FF',
      processingSoft: '#173B66',
      success: '#39D08B',
      successSoft: '#10291F',
      warning: '#E2AE54',
      warningSoft: '#36270F',
      risk: '#FB7185',
      riskSoft: '#3F1822',
    },
  },
  platform: {
    light: {
      processing: '#1D4ED8',
      processingSoft: '#DBEAFE',
      success: '#0F766E',
      successSoft: '#CCFBF1',
      warning: '#C2410C',
      warningSoft: '#FFEDD5',
      risk: '#DC2626',
      riskSoft: '#FEE2E2',
    },
    dark: {
      processing: '#93C5FD',
      processingSoft: '#172554',
      success: '#5EEAD4',
      successSoft: '#10322F',
      warning: '#FDBA74',
      warningSoft: '#3A2410',
      risk: '#FB7185',
      riskSoft: '#3A1420',
    },
  },
  expert: {
    light: {
      processing: '#4A8BFF',
      processingSoft: '#1A2A45',
      success: '#3AD39F',
      successSoft: '#102A21',
      warning: '#D6933B',
      warningSoft: '#342614',
      risk: '#FB7185',
      riskSoft: '#341722',
    },
    dark: {
      processing: '#4A8BFF',
      processingSoft: '#1A2A45',
      success: '#3AD39F',
      successSoft: '#102A21',
      warning: '#D6933B',
      warningSoft: '#342614',
      risk: '#FB7185',
      riskSoft: '#341722',
    },
  },
}

function hasDesktopTheme(endpoint: EndpointVariant): endpoint is keyof typeof desktopThemeTokens {
  return endpoint === 'merchant' || endpoint === 'platform' || endpoint === 'expert'
}

export function resolveEndpointPreviewMode(
  endpoint: EndpointVariant,
  mode: PreviewMode,
): PreviewMode {
  if (endpoint === 'expert') {
    return 'dark'
  }

  return mode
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
  endpoint: EndpointVariant,
  semantic: ThemeSemanticTokens,
  mode: PreviewMode,
): CSSProperties {
  const stateTokens = hasDesktopTheme(endpoint)
    ? desktopStateTokens[endpoint][mode]
    : semanticStateTokens[mode]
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
    '--state-processing': stateTokens.processing,
    '--state-processing-soft': stateTokens.processingSoft,
    '--state-success': stateTokens.success,
    '--state-success-soft': stateTokens.successSoft,
    '--state-warning': stateTokens.warning,
    '--state-warning-soft': stateTokens.warningSoft,
    '--state-risk': stateTokens.risk,
    '--state-risk-soft': stateTokens.riskSoft,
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
