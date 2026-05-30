import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const packageRoot = path.resolve(__dirname, '..')
const repoRoot = path.resolve(packageRoot, '../..')

const sourcePath = path.join(packageRoot, 'src', 'tokens.json')
const tsOutputPath = path.join(packageRoot, 'src', 'generated')
const cssOutputPath = path.join(repoRoot, 'packages', 'ui', 'src', 'styles', 'generated')

const tokenData = JSON.parse(await readFile(sourcePath, 'utf8'))

const semanticAliases = {
  light: {
    background: 'surface-canvas',
    foreground: 'text-primary',
    card: 'surface-panel',
    'card-foreground': 'text-primary',
    popover: 'surface-overlay',
    'popover-foreground': 'text-primary',
    primary: 'brand-primary',
    'primary-foreground': 'brand-on-primary',
    secondary: 'surface-emphasis',
    'secondary-foreground': 'brand-primary-strong',
    muted: 'surface-panel-muted',
    'muted-foreground': 'text-tertiary',
    accent: 'brand-primary-soft',
    'accent-foreground': 'brand-primary-strong',
    destructive: 'state-risk',
    'destructive-foreground': 'text-inverse',
    border: 'border-default',
    input: 'border-default',
    ring: 'focus-ring',
    radius: 'radius-md',
  },
  dark: {
    background: 'surface-canvas',
    foreground: 'text-primary',
    card: 'surface-panel',
    'card-foreground': 'text-primary',
    popover: 'surface-overlay',
    'popover-foreground': 'text-primary',
    primary: 'brand-primary',
    'primary-foreground': 'brand-on-primary',
    secondary: 'surface-emphasis',
    'secondary-foreground': 'text-primary',
    muted: 'surface-panel-muted',
    'muted-foreground': 'text-tertiary',
    accent: 'brand-primary-soft',
    'accent-foreground': 'text-primary',
    destructive: 'state-risk',
    'destructive-foreground': 'text-primary',
    border: 'border-default',
    input: 'border-default',
    ring: 'focus-ring',
    radius: 'radius-md',
  },
}

const semanticSnapshotMap = {
  background: 'background',
  foreground: 'foreground',
  card: 'card',
  'card-foreground': 'cardForeground',
  popover: 'popover',
  'popover-foreground': 'popoverForeground',
  primary: 'primary',
  'primary-foreground': 'primaryForeground',
  secondary: 'secondary',
  'secondary-foreground': 'secondaryForeground',
  muted: 'muted',
  'muted-foreground': 'mutedForeground',
  accent: 'accent',
  'accent-foreground': 'accentForeground',
  destructive: 'destructive',
  'destructive-foreground': 'destructiveForeground',
  border: 'border',
  input: 'input',
  ring: 'ring',
}

function mergeVars(mode, overrides = {}) {
  return { ...tokenData.defaultModes[mode], ...overrides }
}

function resolveValue(vars, key, stack = new Set()) {
  if (!(key in vars)) {
    throw new Error(`Unknown token key: ${key}`)
  }

  const rawValue = vars[key]
  if (typeof rawValue !== 'string') {
    return rawValue
  }

  const refMatch = rawValue.match(/^var\(--([^)]+)\)$/)
  if (!refMatch) {
    return rawValue
  }

  const ref = refMatch[1]
  if (stack.has(ref)) {
    throw new Error(`Circular token reference: ${Array.from(stack).join(' -> ')} -> ${ref}`)
  }

  const next = new Set(stack)
  next.add(ref)
  return resolveValue(vars, ref, next)
}

function createAliasBlock(mode) {
  const aliases = semanticAliases[mode]
  const lines = [`  --radius: var(--${aliases.radius});`]

  for (const [alias, source] of Object.entries(aliases)) {
    if (alias === 'radius') {
      continue
    }
    lines.push(`  --${alias}: var(--${source});`)
  }

  return lines.join('\n')
}

function createCssBlock(selector, vars, mode) {
  const lines = [
    `${selector} {`,
    ...Object.entries(vars).map(([key, value]) => `  --${key}: ${value};`),
  ]

  if (mode) {
    lines.push(createAliasBlock(mode))
  }

  lines.push('}')
  return lines.join('\n')
}

async function writeCssFile(fileName, lightVars, darkVars) {
  const contents = [
    '/* Auto-generated from packages/tokens/src/tokens.json. Do not edit directly. */',
    createCssBlock(':root', lightVars, 'light'),
    '',
    createCssBlock('.dark', darkVars, 'dark'),
    '',
  ].join('\n')

  await writeFile(path.join(cssOutputPath, fileName), contents, 'utf8')
}

function createSemanticSnapshot(vars, mode) {
  const snapshot = {}

  for (const [alias, field] of Object.entries(semanticSnapshotMap)) {
    snapshot[field] = resolveValue(vars, semanticAliases[mode][alias])
  }

  snapshot.radius = Number.parseInt(String(resolveValue(vars, semanticAliases[mode].radius)).replace('px', ''), 10)
  return snapshot
}

function resolveGroupItems(items, vars) {
  return items.map((item) => ({
    name: item.name,
    hex: resolveValue(vars, item.source),
    usage: item.usage,
  }))
}

function describeColorToken(name) {
  if (name.startsWith('surface-')) {
    return '页面、面板与容器背景'
  }
  if (name.startsWith('text-')) {
    return '文本层级与可读性'
  }
  if (name.startsWith('border-')) {
    return '边框、分割线与结构线'
  }
  if (name.startsWith('brand-')) {
    return '品牌主色与主操作语义'
  }
  if (name === 'focus-ring') {
    return '键盘焦点与高亮描边'
  }
  if (name.startsWith('state-')) {
    return '状态反馈与流程结果'
  }
  if (name.startsWith('photo-')) {
    return '照片资产与精修等级语义'
  }
  if (name.startsWith('chart-')) {
    return '图表与数据序列颜色'
  }
  if (name.startsWith('color-')) {
    return '基础色阶与原始色板'
  }
  if (name.startsWith('overlay-') || name === 'tooltip-bg') {
    return '遮罩、浮层与半透明场景'
  }

  return '通用颜色 token'
}

function createColorTokens(vars) {
  return Object.keys(vars)
    .filter((name) =>
      [
        'color-',
        'surface-',
        'text-',
        'border-',
        'brand-',
        'state-',
        'photo-',
        'chart-',
        'overlay-',
      ].some((prefix) => name.startsWith(prefix)) || name === 'focus-ring' || name === 'tooltip-bg',
    )
    .map((name) => ({
      name,
      hex: resolveValue(vars, name),
      usage: describeColorToken(name),
    }))
}

function createValueTokens(vars, prefixes) {
  return Object.keys(vars)
    .filter((name) => prefixes.some((prefix) => name.startsWith(prefix)))
    .map((name) => ({
      name,
      value: String(resolveValue(vars, name)),
    }))
}

function formatDimensionName(token, prefix) {
  const rawName = token.slice(prefix.length)

  if (prefix === 'space-') {
    return rawName.replaceAll('_', '.')
  }

  return rawName
}

function createDimensionTokens(vars, prefix) {
  return Object.keys(vars)
    .filter((name) => name.startsWith(prefix))
    .map((name) => ({
      name: formatDimensionName(name, prefix),
      token: name,
      value: Number.parseInt(String(resolveValue(vars, name)).replace('px', ''), 10),
    }))
}

await mkdir(tsOutputPath, { recursive: true })
await mkdir(cssOutputPath, { recursive: true })

await writeCssFile('base-tokens.css', tokenData.defaultModes.light, tokenData.defaultModes.dark)

for (const [themeName, themeModes] of Object.entries(tokenData.themeModes)) {
  await writeCssFile(`${themeName}-tokens.css`, themeModes.light, themeModes.dark)
}

const semanticThemeTokens = {
  light: createSemanticSnapshot(mergeVars('light'), 'light'),
  dark: createSemanticSnapshot(mergeVars('dark'), 'dark'),
}

const desktopThemeTokens = Object.fromEntries(
  Object.entries(tokenData.themeModes).map(([themeName, themeModes]) => [
    themeName,
    {
      light: createSemanticSnapshot(mergeVars('light', themeModes.light), 'light'),
      dark: createSemanticSnapshot(mergeVars('dark', themeModes.dark), 'dark'),
    },
  ]),
)

const foundationColorGroups = tokenData.guidelines.sharedColorGroups.map((group) => ({
  title: group.title,
  description: group.description,
  items: resolveGroupItems(group.items, mergeVars('light')),
}))

const desktopOverrideGroups = Object.fromEntries(
  Object.entries(tokenData.guidelines.themeOverrideGroups).map(([themeName, groups]) => [
    themeName,
    groups.map((group) => ({
      title: group.title,
      description: group.description,
      items: resolveGroupItems(group.items, mergeVars('light', tokenData.themeModes[themeName].light)),
    })),
  ]),
)

const fontTokens = createValueTokens(tokenData.defaultModes.light, [
  'font-family-',
  'font-size-',
  'line-height-',
  'font-weight-',
])

const spacingTokens = createDimensionTokens(tokenData.defaultModes.light, 'space-')

const radiusTokens = createDimensionTokens(tokenData.defaultModes.light, 'radius-')

const defaultColorTokens = createColorTokens(mergeVars('light'))

const themeColorTokens = Object.fromEntries(
  Object.entries(tokenData.themeModes).map(([themeName, themeModes]) => [
    themeName,
    createColorTokens(mergeVars('light', themeModes.light)),
  ]),
)

const tsContents = `/* Auto-generated from packages/tokens/src/tokens.json. Do not edit directly. */
export type ThemeSemanticTokens = {
  background: string
  foreground: string
  card: string
  cardForeground: string
  popover: string
  popoverForeground: string
  primary: string
  primaryForeground: string
  secondary: string
  secondaryForeground: string
  muted: string
  mutedForeground: string
  accent: string
  accentForeground: string
  destructive: string
  destructiveForeground: string
  border: string
  input: string
  ring: string
  radius: number
}

export type TokenSwatch = {
  name: string
  hex: string
  usage: string
}

export type TokenGroup = {
  title: string
  description: string
  items: TokenSwatch[]
}

export type TypographyToken = {
  name: string
  token: string
  fontSize: number
  lineHeight: number
  fontWeight: number
  fontFamily: string
}

export type DimensionToken = {
  name: string
  token: string
  value: number
}

export type TokenValueEntry = {
  name: string
  value: string
}

export const tokenSourcePath = ${JSON.stringify(tokenData.meta.sourceOfTruth)} as const

export const semanticThemeTokens: Record<'light' | 'dark', ThemeSemanticTokens> = ${JSON.stringify(semanticThemeTokens, null, 2)}

export const desktopThemeTokens: Record<'merchant' | 'platform' | 'expert', Record<'light' | 'dark', ThemeSemanticTokens>> = ${JSON.stringify(desktopThemeTokens, null, 2)}

export const foundationColorGroups: TokenGroup[] = ${JSON.stringify(foundationColorGroups, null, 2)}

export const desktopOverrideGroups: Record<'merchant' | 'platform' | 'expert', TokenGroup[]> = ${JSON.stringify(desktopOverrideGroups, null, 2)}

export const defaultColorTokens: TokenSwatch[] = ${JSON.stringify(defaultColorTokens, null, 2)}

export const themeColorTokens: Record<'merchant' | 'platform' | 'expert', TokenSwatch[]> = ${JSON.stringify(themeColorTokens, null, 2)}

export const fontTokens: TokenValueEntry[] = ${JSON.stringify(fontTokens, null, 2)}

export const typographyTokens: TypographyToken[] = ${JSON.stringify(tokenData.guidelines.typography, null, 2)}

export const spacingTokens: DimensionToken[] = ${JSON.stringify(spacingTokens, null, 2)}

export const radiusTokens: DimensionToken[] = ${JSON.stringify(radiusTokens, null, 2)}
`

await writeFile(path.join(tsOutputPath, 'index.ts'), tsContents, 'utf8')

console.log(`Generated token artifacts from ${tokenData.meta.sourceOfTruth}`)
