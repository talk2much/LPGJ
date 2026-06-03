/* Auto-generated from packages/tokens/src/tokens.json. Do not edit directly. */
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

export const tokenSourcePath = 'packages/tokens/src/tokens.json' as const

export const semanticThemeTokens: Record<'light' | 'dark', ThemeSemanticTokens> = {
  light: {
    background: '#F6F7F8',
    foreground: '#0F172A',
    card: '#FFFFFF',
    cardForeground: '#0F172A',
    popover: '#FFFFFF',
    popoverForeground: '#0F172A',
    primary: '#137FEC',
    primaryForeground: '#FFFFFF',
    secondary: '#E7F2FD',
    secondaryForeground: '#0B5EC7',
    muted: '#F8FAFC',
    mutedForeground: '#64748B',
    accent: '#E7F2FD',
    accentForeground: '#0B5EC7',
    destructive: '#F94F62',
    destructiveForeground: '#FFFFFF',
    border: '#E2E8F0',
    input: '#E2E8F0',
    ring: '#137FEC',
    radius: 6,
  },
  dark: {
    background: '#0F172A',
    foreground: '#F8FAFC',
    card: '#111827',
    cardForeground: '#F8FAFC',
    popover: '#111827',
    popoverForeground: '#F8FAFC',
    primary: '#4DA3F4',
    primaryForeground: '#081425',
    secondary: '#14335F',
    secondaryForeground: '#F8FAFC',
    muted: '#1E293B',
    mutedForeground: '#94A3B8',
    accent: '#14335F',
    accentForeground: '#F8FAFC',
    destructive: '#FB7185',
    destructiveForeground: '#F8FAFC',
    border: '#334155',
    input: '#334155',
    ring: '#4DA3F4',
    radius: 6,
  },
}

export const desktopThemeTokens: Record<
  'merchant' | 'platform' | 'expert',
  Record<'light' | 'dark', ThemeSemanticTokens>
> = {
  merchant: {
    light: {
      background: '#F4F8FC',
      foreground: '#132033',
      card: '#FFFFFF',
      cardForeground: '#132033',
      popover: '#FFFFFF',
      popoverForeground: '#132033',
      primary: '#137FEC',
      primaryForeground: '#FFFFFF',
      secondary: '#D9EBFF',
      secondaryForeground: '#0B5EC7',
      muted: '#EEF4FA',
      mutedForeground: '#72839A',
      accent: '#E8F3FF',
      accentForeground: '#0B5EC7',
      destructive: '#E45468',
      destructiveForeground: '#FFFFFF',
      border: '#D7E2EE',
      input: '#D7E2EE',
      ring: '#137FEC',
      radius: 6,
    },
    dark: {
      background: '#0F1722',
      foreground: '#F3F7FB',
      card: '#17212D',
      cardForeground: '#F3F7FB',
      popover: '#17212D',
      popoverForeground: '#F3F7FB',
      primary: '#6CB6FF',
      primaryForeground: '#081425',
      secondary: '#173B66',
      secondaryForeground: '#F3F7FB',
      muted: '#1D2936',
      mutedForeground: '#93A6BC',
      accent: '#173B66',
      accentForeground: '#F3F7FB',
      destructive: '#FB7185',
      destructiveForeground: '#F3F7FB',
      border: '#314255',
      input: '#314255',
      ring: '#6CB6FF',
      radius: 6,
    },
  },
  platform: {
    light: {
      background: '#F8FAFC',
      foreground: '#0F172A',
      card: '#FFFFFF',
      cardForeground: '#0F172A',
      popover: '#FFFFFF',
      popoverForeground: '#0F172A',
      primary: '#1E3A8A',
      primaryForeground: '#FFFFFF',
      secondary: '#DBEAFE',
      secondaryForeground: '#172554',
      muted: '#E9EEF5',
      mutedForeground: '#64748B',
      accent: '#DBEAFE',
      accentForeground: '#172554',
      destructive: '#DC2626',
      destructiveForeground: '#FFFFFF',
      border: '#DDE3EA',
      input: '#DDE3EA',
      ring: '#1E3A8A',
      radius: 6,
    },
    dark: {
      background: '#0F172A',
      foreground: '#F8FAFC',
      card: '#111827',
      cardForeground: '#F8FAFC',
      popover: '#111827',
      popoverForeground: '#F8FAFC',
      primary: '#93C5FD',
      primaryForeground: '#0F172A',
      secondary: '#172554',
      secondaryForeground: '#F8FAFC',
      muted: '#1E293B',
      mutedForeground: '#94A3B8',
      accent: '#172554',
      accentForeground: '#F8FAFC',
      destructive: '#FB7185',
      destructiveForeground: '#F8FAFC',
      border: '#334155',
      input: '#334155',
      ring: '#93C5FD',
      radius: 6,
    },
  },
  expert: {
    light: {
      background: '#111315',
      foreground: '#F5F5F2',
      card: '#20232A',
      cardForeground: '#F5F5F2',
      popover: '#20232A',
      popoverForeground: '#F5F5F2',
      primary: '#4A8BFF',
      primaryForeground: '#0F1624',
      secondary: '#322715',
      secondaryForeground: '#79AAFF',
      muted: '#181A1E',
      mutedForeground: '#A8ADB7',
      accent: '#1A2A45',
      accentForeground: '#79AAFF',
      destructive: '#FB7185',
      destructiveForeground: '#0F1624',
      border: '#3A3F49',
      input: '#3A3F49',
      ring: '#D6933B',
      radius: 6,
    },
    dark: {
      background: '#111315',
      foreground: '#F5F5F2',
      card: '#20232A',
      cardForeground: '#F5F5F2',
      popover: '#20232A',
      popoverForeground: '#F5F5F2',
      primary: '#4A8BFF',
      primaryForeground: '#0F1624',
      secondary: '#322715',
      secondaryForeground: '#F5F5F2',
      muted: '#181A1E',
      mutedForeground: '#A8ADB7',
      accent: '#1A2A45',
      accentForeground: '#F5F5F2',
      destructive: '#FB7185',
      destructiveForeground: '#F5F5F2',
      border: '#3A3F49',
      input: '#3A3F49',
      ring: '#D6933B',
      radius: 6,
    },
  },
}

export const foundationColorGroups: TokenGroup[] = [
  {
    title: '共享品牌与状态',
    description: '来自桌面端概念稿的共享骨架，供不同 PC 端继承再覆盖。',
    items: [
      {
        name: 'primary-base',
        hex: '#137FEC',
        usage: '主按钮、主链接、焦点高亮',
      },
      {
        name: 'primary-dark',
        hex: '#0B5EC7',
        usage: 'pressed、深层强调、文字反差',
      },
      {
        name: 'primary-light',
        hex: '#E7F2FD',
        usage: '浅色容器、hover、选中底',
      },
      {
        name: 'gold-base',
        hex: '#C99238',
        usage: '价值感、专家背书、大师精修',
      },
      {
        name: 'success-base',
        hex: '#0DB777',
        usage: '成功状态、完成结果、正向反馈',
      },
      {
        name: 'danger-base',
        hex: '#F94F62',
        usage: '危险操作、拒绝、错误提示',
      },
      {
        name: 'warning-base',
        hex: '#FFA50C',
        usage: '待处理、提醒、警示但未失败',
      },
    ],
  },
  {
    title: '文字层级',
    description: '从标题到占位态共 4 级，适合后台、表格和说明信息。',
    items: [
      {
        name: 'text-primary',
        hex: '#0F172A',
        usage: '标题、关键数据、一级信息',
      },
      {
        name: 'text-secondary',
        hex: '#334155',
        usage: '正文、次级标题、重要说明',
      },
      {
        name: 'text-tertiary',
        hex: '#64748B',
        usage: '辅助文案、元信息、弱说明',
      },
      {
        name: 'text-quaternary',
        hex: '#94A3B8',
        usage: '占位、禁用、弱弱态',
      },
      {
        name: 'text-white',
        hex: '#FFFFFF',
        usage: '深底按钮、深色图层上的文字',
      },
    ],
  },
  {
    title: '背景与结构',
    description: '共享 PC 的层级骨架，端级主要通过这里做气质差异化。',
    items: [
      {
        name: 'bg-fill-white',
        hex: '#FFFFFF',
        usage: '卡片、弹窗、浮层',
      },
      {
        name: 'bg-fill-disabled',
        hex: '#F8FAFC',
        usage: '禁用区域、不可编辑表单',
      },
      {
        name: 'bg-fill-container',
        hex: '#F6F7F8',
        usage: '页面背景、列表底色',
      },
      {
        name: 'bg-divider',
        hex: '#F1F5F9',
        usage: '弱分区、表头底、浅层分隔',
      },
      {
        name: 'bg-border',
        hex: '#E2E8F0',
        usage: '边框、输入框描边、结构线',
      },
    ],
  },
  {
    title: '半透明',
    description: '目前只先接入遮罩和 tooltip，后续可继续补组件层级透明度。',
    items: [
      {
        name: 'tr-overlay-40%',
        hex: '#0F172A66',
        usage: '遮罩层、图片覆盖层',
      },
      {
        name: 'tr-tooltips-90%',
        hex: '#0F172AE6',
        usage: 'tooltip、深色说明浮层',
      },
    ],
  },
  {
    title: '业务语义',
    description: 'PC 端稳定使用的照片资产与图表语义，避免在页面里重新发明颜色含义。',
    items: [
      {
        name: 'photo-raw',
        hex: '#94A3B8',
        usage: '底片、未处理素材、原始资产',
      },
      {
        name: 'photo-standard',
        hex: '#137FEC',
        usage: '标准精修、处理中资产、可操作对象',
      },
      {
        name: 'photo-master',
        hex: '#C99238',
        usage: '大师精修、高价值成品、专家权益',
      },
      {
        name: 'chart-series-1',
        hex: '#137FEC',
        usage: '主趋势、核心业务指标',
      },
      {
        name: 'chart-series-2',
        hex: '#0DB777',
        usage: '正向变化、完成量与留存',
      },
      {
        name: 'chart-series-4',
        hex: '#F94F62',
        usage: '风险、拒绝、损失与回退',
      },
    ],
  },
]

export const desktopOverrideGroups: Record<'merchant' | 'platform' | 'expert', TokenGroup[]> = {
  merchant: [
    {
      title: 'Merchant 覆盖',
      description: '把共享骨架收敛成更像影像工作室的经营桌面，主操作更克制，价值色更温暖。',
      items: [
        {
          name: 'brand-primary',
          hex: '#137FEC',
          usage: '主按钮、关键提交、主导航当前态',
        },
        {
          name: 'surface-canvas',
          hex: '#F4F8FC',
          usage: '页面底色，保留轻微工作室纸感',
        },
        {
          name: 'surface-emphasis',
          hex: '#D9EBFF',
          usage: '摘要区、价值提示、选中底',
        },
        {
          name: 'focus-ring',
          hex: '#137FEC',
          usage: '键盘焦点、高价值确认、重要提醒',
        },
        {
          name: 'photo-master',
          hex: '#C99238',
          usage: '大师精修、专家背书与高价值权益',
        },
      ],
    },
  ],
  platform: [
    {
      title: 'Platform 覆盖',
      description: '把共享骨架改成更冷静的指挥台风格，强调审核、风控和财务的可追责密度。',
      items: [
        {
          name: 'brand-primary',
          hex: '#1E3A8A',
          usage: '审核通过、主导航定位、关键批量操作',
        },
        {
          name: 'surface-canvas',
          hex: '#F8FAFC',
          usage: '高密度后台底色，减少视觉噪点',
        },
        {
          name: 'border-default',
          hex: '#DDE3EA',
          usage: '表格结构线、筛选器、详情抽屉边界',
        },
        {
          name: 'state-processing',
          hex: '#1D4ED8',
          usage: '排队、处理中、调度状态',
        },
        {
          name: 'state-risk',
          hex: '#DC2626',
          usage: '拒绝、冻结、逾期、风控告警',
        },
      ],
    },
  ],
  expert: [
    {
      title: 'Expert 覆盖',
      description: '把共享骨架压成稳定暗房色阶，突出画布判断、版本对比和语义协作。',
      items: [
        {
          name: 'surface-canvas',
          hex: '#111315',
          usage: '专家工作区总背景，压低非画布干扰',
        },
        {
          name: 'surface-panel',
          hex: '#20232A',
          usage: '版本栏、参数面板、语义控制区',
        },
        {
          name: 'brand-primary',
          hex: '#4A8BFF',
          usage: '当前步骤、选中态、AI 协作入口',
        },
        {
          name: 'focus-ring',
          hex: '#D6933B',
          usage: '返修反馈、风险提示、关键确认',
        },
        {
          name: 'photo-master',
          hex: '#D6933B',
          usage: '成品交付、高价值版本和对比结果',
        },
      ],
    },
  ],
}

export const defaultColorTokens: TokenSwatch[] = [
  {
    name: 'color-neutral-0',
    hex: '#FFFFFF',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-neutral-50',
    hex: '#F8FAFC',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-neutral-100',
    hex: '#F1F5F9',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-neutral-200',
    hex: '#E2E8F0',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-neutral-300',
    hex: '#CBD5E1',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-neutral-400',
    hex: '#94A3B8',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-neutral-500',
    hex: '#64748B',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-neutral-600',
    hex: '#475569',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-neutral-700',
    hex: '#334155',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-neutral-800',
    hex: '#1E293B',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-neutral-900',
    hex: '#0F172A',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-blue-100',
    hex: '#E7F2FD',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-blue-500',
    hex: '#137FEC',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-blue-600',
    hex: '#0B5EC7',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-blue-700',
    hex: '#084A9E',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-green-100',
    hex: '#E7F8F2',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-green-500',
    hex: '#0DB777',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-green-600',
    hex: '#0B9A64',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-orange-100',
    hex: '#FFF4E6',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-orange-500',
    hex: '#FFA50C',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-orange-600',
    hex: '#D97C00',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-red-100',
    hex: '#FEE7EA',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-red-500',
    hex: '#F94F62',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-red-600',
    hex: '#D93A52',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-gold-100',
    hex: '#F7EDD9',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-gold-300',
    hex: '#E5C994',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-gold-400',
    hex: '#E1B23D',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-gold-500',
    hex: '#C99238',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-gold-600',
    hex: '#A96F00',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'color-gold-700',
    hex: '#8A5B1D',
    usage: '基础色阶与原始色板',
  },
  {
    name: 'surface-canvas',
    hex: '#F6F7F8',
    usage: '页面、面板与容器背景',
  },
  {
    name: 'surface-panel',
    hex: '#FFFFFF',
    usage: '页面、面板与容器背景',
  },
  {
    name: 'surface-panel-muted',
    hex: '#F8FAFC',
    usage: '页面、面板与容器背景',
  },
  {
    name: 'surface-elevated',
    hex: '#FFFFFF',
    usage: '页面、面板与容器背景',
  },
  {
    name: 'surface-emphasis',
    hex: '#E7F2FD',
    usage: '页面、面板与容器背景',
  },
  {
    name: 'surface-overlay',
    hex: '#FFFFFF',
    usage: '页面、面板与容器背景',
  },
  {
    name: 'text-primary',
    hex: '#0F172A',
    usage: '文本层级与可读性',
  },
  {
    name: 'text-secondary',
    hex: '#334155',
    usage: '文本层级与可读性',
  },
  {
    name: 'text-tertiary',
    hex: '#64748B',
    usage: '文本层级与可读性',
  },
  {
    name: 'text-disabled',
    hex: '#94A3B8',
    usage: '文本层级与可读性',
  },
  {
    name: 'text-inverse',
    hex: '#FFFFFF',
    usage: '文本层级与可读性',
  },
  {
    name: 'border-subtle',
    hex: '#F1F5F9',
    usage: '边框、分割线与结构线',
  },
  {
    name: 'border-default',
    hex: '#E2E8F0',
    usage: '边框、分割线与结构线',
  },
  {
    name: 'border-strong',
    hex: '#CBD5E1',
    usage: '边框、分割线与结构线',
  },
  {
    name: 'brand-primary',
    hex: '#137FEC',
    usage: '品牌主色与主操作语义',
  },
  {
    name: 'brand-primary-strong',
    hex: '#0B5EC7',
    usage: '品牌主色与主操作语义',
  },
  {
    name: 'brand-primary-soft',
    hex: '#E7F2FD',
    usage: '品牌主色与主操作语义',
  },
  {
    name: 'brand-on-primary',
    hex: '#FFFFFF',
    usage: '品牌主色与主操作语义',
  },
  {
    name: 'focus-ring',
    hex: '#137FEC',
    usage: '键盘焦点与高亮描边',
  },
  {
    name: 'state-processing',
    hex: '#137FEC',
    usage: '状态反馈与流程结果',
  },
  {
    name: 'state-processing-soft',
    hex: '#E7F2FD',
    usage: '状态反馈与流程结果',
  },
  {
    name: 'state-success',
    hex: '#0DB777',
    usage: '状态反馈与流程结果',
  },
  {
    name: 'state-success-soft',
    hex: '#E7F8F2',
    usage: '状态反馈与流程结果',
  },
  {
    name: 'state-warning',
    hex: '#FFA50C',
    usage: '状态反馈与流程结果',
  },
  {
    name: 'state-warning-soft',
    hex: '#FFF4E6',
    usage: '状态反馈与流程结果',
  },
  {
    name: 'state-risk',
    hex: '#F94F62',
    usage: '状态反馈与流程结果',
  },
  {
    name: 'state-risk-soft',
    hex: '#FEE7EA',
    usage: '状态反馈与流程结果',
  },
  {
    name: 'photo-raw',
    hex: '#94A3B8',
    usage: '照片资产与精修等级语义',
  },
  {
    name: 'photo-standard',
    hex: '#137FEC',
    usage: '照片资产与精修等级语义',
  },
  {
    name: 'photo-master',
    hex: '#C99238',
    usage: '照片资产与精修等级语义',
  },
  {
    name: 'chart-series-1',
    hex: '#137FEC',
    usage: '图表与数据序列颜色',
  },
  {
    name: 'chart-series-2',
    hex: '#0DB777',
    usage: '图表与数据序列颜色',
  },
  {
    name: 'chart-series-3',
    hex: '#C99238',
    usage: '图表与数据序列颜色',
  },
  {
    name: 'chart-series-4',
    hex: '#F94F62',
    usage: '图表与数据序列颜色',
  },
  {
    name: 'chart-series-5',
    hex: '#64748B',
    usage: '图表与数据序列颜色',
  },
  {
    name: 'chart-series-6',
    hex: '#8B5CF6',
    usage: '图表与数据序列颜色',
  },
  {
    name: 'overlay-40',
    hex: '#0F172A66',
    usage: '遮罩、浮层与半透明场景',
  },
  {
    name: 'tooltip-bg',
    hex: '#0F172AE6',
    usage: '遮罩、浮层与半透明场景',
  },
]

export const themeColorTokens: Record<'merchant' | 'platform' | 'expert', TokenSwatch[]> = {
  merchant: [
    {
      name: 'color-neutral-0',
      hex: '#FFFFFF',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-50',
      hex: '#F8FAFC',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-100',
      hex: '#F1F5F9',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-200',
      hex: '#E2E8F0',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-300',
      hex: '#CBD5E1',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-400',
      hex: '#94A3B8',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-500',
      hex: '#64748B',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-600',
      hex: '#475569',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-700',
      hex: '#334155',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-800',
      hex: '#1E293B',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-900',
      hex: '#0F172A',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-blue-100',
      hex: '#E7F2FD',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-blue-500',
      hex: '#137FEC',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-blue-600',
      hex: '#0B5EC7',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-blue-700',
      hex: '#084A9E',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-green-100',
      hex: '#E7F8F2',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-green-500',
      hex: '#0DB777',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-green-600',
      hex: '#0B9A64',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-orange-100',
      hex: '#FFF4E6',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-orange-500',
      hex: '#FFA50C',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-orange-600',
      hex: '#D97C00',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-red-100',
      hex: '#FEE7EA',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-red-500',
      hex: '#F94F62',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-red-600',
      hex: '#D93A52',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-gold-100',
      hex: '#F7EDD9',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-gold-300',
      hex: '#E5C994',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-gold-400',
      hex: '#E1B23D',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-gold-500',
      hex: '#C99238',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-gold-600',
      hex: '#A96F00',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-gold-700',
      hex: '#8A5B1D',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'surface-canvas',
      hex: '#F4F8FC',
      usage: '页面、面板与容器背景',
    },
    {
      name: 'surface-panel',
      hex: '#FFFFFF',
      usage: '页面、面板与容器背景',
    },
    {
      name: 'surface-panel-muted',
      hex: '#EEF4FA',
      usage: '页面、面板与容器背景',
    },
    {
      name: 'surface-elevated',
      hex: '#FFFFFF',
      usage: '页面、面板与容器背景',
    },
    {
      name: 'surface-emphasis',
      hex: '#D9EBFF',
      usage: '页面、面板与容器背景',
    },
    {
      name: 'surface-overlay',
      hex: '#FFFFFF',
      usage: '页面、面板与容器背景',
    },
    {
      name: 'text-primary',
      hex: '#132033',
      usage: '文本层级与可读性',
    },
    {
      name: 'text-secondary',
      hex: '#42536A',
      usage: '文本层级与可读性',
    },
    {
      name: 'text-tertiary',
      hex: '#72839A',
      usage: '文本层级与可读性',
    },
    {
      name: 'text-disabled',
      hex: '#9AA8BA',
      usage: '文本层级与可读性',
    },
    {
      name: 'text-inverse',
      hex: '#FFFFFF',
      usage: '文本层级与可读性',
    },
    {
      name: 'border-subtle',
      hex: '#E7EEF5',
      usage: '边框、分割线与结构线',
    },
    {
      name: 'border-default',
      hex: '#D7E2EE',
      usage: '边框、分割线与结构线',
    },
    {
      name: 'border-strong',
      hex: '#B8C7D8',
      usage: '边框、分割线与结构线',
    },
    {
      name: 'brand-primary',
      hex: '#137FEC',
      usage: '品牌主色与主操作语义',
    },
    {
      name: 'brand-primary-strong',
      hex: '#0B5EC7',
      usage: '品牌主色与主操作语义',
    },
    {
      name: 'brand-primary-soft',
      hex: '#E8F3FF',
      usage: '品牌主色与主操作语义',
    },
    {
      name: 'brand-on-primary',
      hex: '#FFFFFF',
      usage: '品牌主色与主操作语义',
    },
    {
      name: 'focus-ring',
      hex: '#137FEC',
      usage: '键盘焦点与高亮描边',
    },
    {
      name: 'state-processing',
      hex: '#137FEC',
      usage: '状态反馈与流程结果',
    },
    {
      name: 'state-processing-soft',
      hex: '#E8F3FF',
      usage: '状态反馈与流程结果',
    },
    {
      name: 'state-success',
      hex: '#12A66A',
      usage: '状态反馈与流程结果',
    },
    {
      name: 'state-success-soft',
      hex: '#E7F8F2',
      usage: '状态反馈与流程结果',
    },
    {
      name: 'state-warning',
      hex: '#E1B23D',
      usage: '状态反馈与流程结果',
    },
    {
      name: 'state-warning-soft',
      hex: '#F7EDD9',
      usage: '状态反馈与流程结果',
    },
    {
      name: 'state-risk',
      hex: '#E45468',
      usage: '状态反馈与流程结果',
    },
    {
      name: 'state-risk-soft',
      hex: '#FEE7EA',
      usage: '状态反馈与流程结果',
    },
    {
      name: 'photo-raw',
      hex: '#94A3B8',
      usage: '照片资产与精修等级语义',
    },
    {
      name: 'photo-standard',
      hex: '#137FEC',
      usage: '照片资产与精修等级语义',
    },
    {
      name: 'photo-master',
      hex: '#C99238',
      usage: '照片资产与精修等级语义',
    },
    {
      name: 'chart-series-1',
      hex: '#137FEC',
      usage: '图表与数据序列颜色',
    },
    {
      name: 'chart-series-2',
      hex: '#16A7A0',
      usage: '图表与数据序列颜色',
    },
    {
      name: 'chart-series-3',
      hex: '#C99238',
      usage: '图表与数据序列颜色',
    },
    {
      name: 'chart-series-4',
      hex: '#12A66A',
      usage: '图表与数据序列颜色',
    },
    {
      name: 'chart-series-5',
      hex: '#E45468',
      usage: '图表与数据序列颜色',
    },
    {
      name: 'chart-series-6',
      hex: '#72839A',
      usage: '图表与数据序列颜色',
    },
    {
      name: 'overlay-40',
      hex: '#0F172A66',
      usage: '遮罩、浮层与半透明场景',
    },
    {
      name: 'tooltip-bg',
      hex: '#0F172AE6',
      usage: '遮罩、浮层与半透明场景',
    },
  ],
  platform: [
    {
      name: 'color-neutral-0',
      hex: '#FFFFFF',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-50',
      hex: '#F8FAFC',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-100',
      hex: '#F1F5F9',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-200',
      hex: '#E2E8F0',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-300',
      hex: '#CBD5E1',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-400',
      hex: '#94A3B8',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-500',
      hex: '#64748B',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-600',
      hex: '#475569',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-700',
      hex: '#334155',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-800',
      hex: '#1E293B',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-900',
      hex: '#0F172A',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-blue-100',
      hex: '#E7F2FD',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-blue-500',
      hex: '#137FEC',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-blue-600',
      hex: '#0B5EC7',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-blue-700',
      hex: '#084A9E',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-green-100',
      hex: '#E7F8F2',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-green-500',
      hex: '#0DB777',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-green-600',
      hex: '#0B9A64',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-orange-100',
      hex: '#FFF4E6',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-orange-500',
      hex: '#FFA50C',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-orange-600',
      hex: '#D97C00',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-red-100',
      hex: '#FEE7EA',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-red-500',
      hex: '#F94F62',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-red-600',
      hex: '#D93A52',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-gold-100',
      hex: '#F7EDD9',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-gold-300',
      hex: '#E5C994',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-gold-400',
      hex: '#E1B23D',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-gold-500',
      hex: '#C99238',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-gold-600',
      hex: '#A96F00',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-gold-700',
      hex: '#8A5B1D',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'surface-canvas',
      hex: '#F8FAFC',
      usage: '页面、面板与容器背景',
    },
    {
      name: 'surface-panel',
      hex: '#FFFFFF',
      usage: '页面、面板与容器背景',
    },
    {
      name: 'surface-panel-muted',
      hex: '#E9EEF5',
      usage: '页面、面板与容器背景',
    },
    {
      name: 'surface-elevated',
      hex: '#FFFFFF',
      usage: '页面、面板与容器背景',
    },
    {
      name: 'surface-emphasis',
      hex: '#DBEAFE',
      usage: '页面、面板与容器背景',
    },
    {
      name: 'surface-overlay',
      hex: '#FFFFFF',
      usage: '页面、面板与容器背景',
    },
    {
      name: 'text-primary',
      hex: '#0F172A',
      usage: '文本层级与可读性',
    },
    {
      name: 'text-secondary',
      hex: '#1E293B',
      usage: '文本层级与可读性',
    },
    {
      name: 'text-tertiary',
      hex: '#64748B',
      usage: '文本层级与可读性',
    },
    {
      name: 'text-disabled',
      hex: '#94A3B8',
      usage: '文本层级与可读性',
    },
    {
      name: 'text-inverse',
      hex: '#FFFFFF',
      usage: '文本层级与可读性',
    },
    {
      name: 'border-subtle',
      hex: '#E9EEF5',
      usage: '边框、分割线与结构线',
    },
    {
      name: 'border-default',
      hex: '#DDE3EA',
      usage: '边框、分割线与结构线',
    },
    {
      name: 'border-strong',
      hex: '#C8D3DF',
      usage: '边框、分割线与结构线',
    },
    {
      name: 'brand-primary',
      hex: '#1E3A8A',
      usage: '品牌主色与主操作语义',
    },
    {
      name: 'brand-primary-strong',
      hex: '#172554',
      usage: '品牌主色与主操作语义',
    },
    {
      name: 'brand-primary-soft',
      hex: '#DBEAFE',
      usage: '品牌主色与主操作语义',
    },
    {
      name: 'brand-on-primary',
      hex: '#FFFFFF',
      usage: '品牌主色与主操作语义',
    },
    {
      name: 'focus-ring',
      hex: '#1E3A8A',
      usage: '键盘焦点与高亮描边',
    },
    {
      name: 'state-processing',
      hex: '#1D4ED8',
      usage: '状态反馈与流程结果',
    },
    {
      name: 'state-processing-soft',
      hex: '#DBEAFE',
      usage: '状态反馈与流程结果',
    },
    {
      name: 'state-success',
      hex: '#0F766E',
      usage: '状态反馈与流程结果',
    },
    {
      name: 'state-success-soft',
      hex: '#CCFBF1',
      usage: '状态反馈与流程结果',
    },
    {
      name: 'state-warning',
      hex: '#C2410C',
      usage: '状态反馈与流程结果',
    },
    {
      name: 'state-warning-soft',
      hex: '#FFEDD5',
      usage: '状态反馈与流程结果',
    },
    {
      name: 'state-risk',
      hex: '#DC2626',
      usage: '状态反馈与流程结果',
    },
    {
      name: 'state-risk-soft',
      hex: '#FEE2E2',
      usage: '状态反馈与流程结果',
    },
    {
      name: 'photo-raw',
      hex: '#94A3B8',
      usage: '照片资产与精修等级语义',
    },
    {
      name: 'photo-standard',
      hex: '#1D4ED8',
      usage: '照片资产与精修等级语义',
    },
    {
      name: 'photo-master',
      hex: '#B45309',
      usage: '照片资产与精修等级语义',
    },
    {
      name: 'chart-series-1',
      hex: '#1E3A8A',
      usage: '图表与数据序列颜色',
    },
    {
      name: 'chart-series-2',
      hex: '#1D4ED8',
      usage: '图表与数据序列颜色',
    },
    {
      name: 'chart-series-3',
      hex: '#0F766E',
      usage: '图表与数据序列颜色',
    },
    {
      name: 'chart-series-4',
      hex: '#DC2626',
      usage: '图表与数据序列颜色',
    },
    {
      name: 'chart-series-5',
      hex: '#C2410C',
      usage: '图表与数据序列颜色',
    },
    {
      name: 'chart-series-6',
      hex: '#64748B',
      usage: '图表与数据序列颜色',
    },
    {
      name: 'overlay-40',
      hex: '#0F172A66',
      usage: '遮罩、浮层与半透明场景',
    },
    {
      name: 'tooltip-bg',
      hex: '#0F172AE6',
      usage: '遮罩、浮层与半透明场景',
    },
  ],
  expert: [
    {
      name: 'color-neutral-0',
      hex: '#FFFFFF',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-50',
      hex: '#F8FAFC',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-100',
      hex: '#F1F5F9',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-200',
      hex: '#E2E8F0',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-300',
      hex: '#CBD5E1',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-400',
      hex: '#94A3B8',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-500',
      hex: '#64748B',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-600',
      hex: '#475569',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-700',
      hex: '#334155',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-800',
      hex: '#1E293B',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-neutral-900',
      hex: '#0F172A',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-blue-100',
      hex: '#E7F2FD',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-blue-500',
      hex: '#137FEC',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-blue-600',
      hex: '#0B5EC7',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-blue-700',
      hex: '#084A9E',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-green-100',
      hex: '#E7F8F2',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-green-500',
      hex: '#0DB777',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-green-600',
      hex: '#0B9A64',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-orange-100',
      hex: '#FFF4E6',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-orange-500',
      hex: '#FFA50C',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-orange-600',
      hex: '#D97C00',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-red-100',
      hex: '#FEE7EA',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-red-500',
      hex: '#F94F62',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-red-600',
      hex: '#D93A52',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-gold-100',
      hex: '#F7EDD9',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-gold-300',
      hex: '#E5C994',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-gold-400',
      hex: '#E1B23D',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-gold-500',
      hex: '#C99238',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-gold-600',
      hex: '#A96F00',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'color-gold-700',
      hex: '#8A5B1D',
      usage: '基础色阶与原始色板',
    },
    {
      name: 'surface-canvas',
      hex: '#111315',
      usage: '页面、面板与容器背景',
    },
    {
      name: 'surface-panel',
      hex: '#20232A',
      usage: '页面、面板与容器背景',
    },
    {
      name: 'surface-panel-muted',
      hex: '#181A1E',
      usage: '页面、面板与容器背景',
    },
    {
      name: 'surface-elevated',
      hex: '#252933',
      usage: '页面、面板与容器背景',
    },
    {
      name: 'surface-emphasis',
      hex: '#322715',
      usage: '页面、面板与容器背景',
    },
    {
      name: 'surface-overlay',
      hex: '#20232A',
      usage: '页面、面板与容器背景',
    },
    {
      name: 'text-primary',
      hex: '#F5F5F2',
      usage: '文本层级与可读性',
    },
    {
      name: 'text-secondary',
      hex: '#D6DAE2',
      usage: '文本层级与可读性',
    },
    {
      name: 'text-tertiary',
      hex: '#A8ADB7',
      usage: '文本层级与可读性',
    },
    {
      name: 'text-disabled',
      hex: '#6F7683',
      usage: '文本层级与可读性',
    },
    {
      name: 'text-inverse',
      hex: '#0F1624',
      usage: '文本层级与可读性',
    },
    {
      name: 'border-subtle',
      hex: '#2C313A',
      usage: '边框、分割线与结构线',
    },
    {
      name: 'border-default',
      hex: '#3A3F49',
      usage: '边框、分割线与结构线',
    },
    {
      name: 'border-strong',
      hex: '#4C5361',
      usage: '边框、分割线与结构线',
    },
    {
      name: 'brand-primary',
      hex: '#4A8BFF',
      usage: '品牌主色与主操作语义',
    },
    {
      name: 'brand-primary-strong',
      hex: '#79AAFF',
      usage: '品牌主色与主操作语义',
    },
    {
      name: 'brand-primary-soft',
      hex: '#1A2A45',
      usage: '品牌主色与主操作语义',
    },
    {
      name: 'brand-on-primary',
      hex: '#0F1624',
      usage: '品牌主色与主操作语义',
    },
    {
      name: 'focus-ring',
      hex: '#D6933B',
      usage: '键盘焦点与高亮描边',
    },
    {
      name: 'state-processing',
      hex: '#4A8BFF',
      usage: '状态反馈与流程结果',
    },
    {
      name: 'state-processing-soft',
      hex: '#1A2A45',
      usage: '状态反馈与流程结果',
    },
    {
      name: 'state-success',
      hex: '#3AD39F',
      usage: '状态反馈与流程结果',
    },
    {
      name: 'state-success-soft',
      hex: '#102A21',
      usage: '状态反馈与流程结果',
    },
    {
      name: 'state-warning',
      hex: '#D6933B',
      usage: '状态反馈与流程结果',
    },
    {
      name: 'state-warning-soft',
      hex: '#342614',
      usage: '状态反馈与流程结果',
    },
    {
      name: 'state-risk',
      hex: '#FB7185',
      usage: '状态反馈与流程结果',
    },
    {
      name: 'state-risk-soft',
      hex: '#341722',
      usage: '状态反馈与流程结果',
    },
    {
      name: 'photo-raw',
      hex: '#6F7683',
      usage: '照片资产与精修等级语义',
    },
    {
      name: 'photo-standard',
      hex: '#4A8BFF',
      usage: '照片资产与精修等级语义',
    },
    {
      name: 'photo-master',
      hex: '#D6933B',
      usage: '照片资产与精修等级语义',
    },
    {
      name: 'chart-series-1',
      hex: '#4A8BFF',
      usage: '图表与数据序列颜色',
    },
    {
      name: 'chart-series-2',
      hex: '#3AD39F',
      usage: '图表与数据序列颜色',
    },
    {
      name: 'chart-series-3',
      hex: '#D6933B',
      usage: '图表与数据序列颜色',
    },
    {
      name: 'chart-series-4',
      hex: '#FB7185',
      usage: '图表与数据序列颜色',
    },
    {
      name: 'chart-series-5',
      hex: '#A8ADB7',
      usage: '图表与数据序列颜色',
    },
    {
      name: 'chart-series-6',
      hex: '#C4B5FD',
      usage: '图表与数据序列颜色',
    },
    {
      name: 'overlay-40',
      hex: '#0F172A66',
      usage: '遮罩、浮层与半透明场景',
    },
    {
      name: 'tooltip-bg',
      hex: '#0F172AE6',
      usage: '遮罩、浮层与半透明场景',
    },
  ],
}

export const fontTokens: TokenValueEntry[] = [
  {
    name: 'font-family-sans',
    value:
      "'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif",
  },
  {
    name: 'font-family-mono',
    value:
      "'JetBrains Mono', 'Geist Mono', 'SFMono-Regular', ui-monospace, 'Cascadia Code', monospace",
  },
  {
    name: 'font-size-12',
    value: '12px',
  },
  {
    name: 'font-size-14',
    value: '14px',
  },
  {
    name: 'font-size-16',
    value: '16px',
  },
  {
    name: 'font-size-18',
    value: '18px',
  },
  {
    name: 'font-size-20',
    value: '20px',
  },
  {
    name: 'line-height-12',
    value: '20px',
  },
  {
    name: 'line-height-14',
    value: '22px',
  },
  {
    name: 'line-height-16',
    value: '24px',
  },
  {
    name: 'line-height-18',
    value: '28px',
  },
  {
    name: 'line-height-20',
    value: '30px',
  },
  {
    name: 'font-weight-regular',
    value: '400',
  },
  {
    name: 'font-weight-medium',
    value: '500',
  },
]

export const typographyTokens: TypographyToken[] = [
  {
    name: '标题 20M',
    token: 'heading-20m',
    fontSize: 20,
    lineHeight: 30,
    fontWeight: 500,
    fontFamily: 'PingFang SC',
  },
  {
    name: '标题 18M',
    token: 'heading-18m',
    fontSize: 18,
    lineHeight: 28,
    fontWeight: 500,
    fontFamily: 'PingFang SC',
  },
  {
    name: '标题 16M',
    token: 'heading-16m',
    fontSize: 16,
    lineHeight: 24,
    fontWeight: 500,
    fontFamily: 'PingFang SC',
  },
  {
    name: '标题 16R',
    token: 'heading-16r',
    fontSize: 16,
    lineHeight: 24,
    fontWeight: 400,
    fontFamily: 'PingFang SC',
  },
  {
    name: '正文 14M',
    token: 'body-14m',
    fontSize: 14,
    lineHeight: 22,
    fontWeight: 500,
    fontFamily: 'PingFang SC',
  },
  {
    name: '正文 14R',
    token: 'body-14r',
    fontSize: 14,
    lineHeight: 22,
    fontWeight: 400,
    fontFamily: 'PingFang SC',
  },
  {
    name: '正文 12M',
    token: 'small-12m',
    fontSize: 12,
    lineHeight: 20,
    fontWeight: 500,
    fontFamily: 'PingFang SC',
  },
  {
    name: '正文 12R',
    token: 'small-12r',
    fontSize: 12,
    lineHeight: 20,
    fontWeight: 400,
    fontFamily: 'PingFang SC',
  },
]

export const spacingTokens: DimensionToken[] = [
  {
    name: '0.5',
    token: 'space-0_5',
    value: 2,
  },
  {
    name: '1',
    token: 'space-1',
    value: 4,
  },
  {
    name: '1.5',
    token: 'space-1_5',
    value: 6,
  },
  {
    name: '2',
    token: 'space-2',
    value: 8,
  },
  {
    name: '2.5',
    token: 'space-2_5',
    value: 10,
  },
  {
    name: '3',
    token: 'space-3',
    value: 12,
  },
  {
    name: '3.5',
    token: 'space-3_5',
    value: 14,
  },
  {
    name: '4',
    token: 'space-4',
    value: 16,
  },
  {
    name: '4.5',
    token: 'space-4_5',
    value: 18,
  },
  {
    name: '5',
    token: 'space-5',
    value: 20,
  },
  {
    name: '6',
    token: 'space-6',
    value: 24,
  },
  {
    name: '7',
    token: 'space-7',
    value: 28,
  },
  {
    name: '8',
    token: 'space-8',
    value: 32,
  },
  {
    name: '9',
    token: 'space-9',
    value: 36,
  },
  {
    name: '10',
    token: 'space-10',
    value: 40,
  },
]

export const radiusTokens: DimensionToken[] = [
  {
    name: 'none',
    token: 'radius-none',
    value: 0,
  },
  {
    name: '2xs',
    token: 'radius-2xs',
    value: 1,
  },
  {
    name: 'xs',
    token: 'radius-xs',
    value: 2,
  },
  {
    name: 'sm',
    token: 'radius-sm',
    value: 4,
  },
  {
    name: 'md',
    token: 'radius-md',
    value: 6,
  },
  {
    name: 'lg',
    token: 'radius-lg',
    value: 8,
  },
  {
    name: 'xl',
    token: 'radius-xl',
    value: 12,
  },
  {
    name: '2xl',
    token: 'radius-2xl',
    value: 16,
  },
  {
    name: '3xl',
    token: 'radius-3xl',
    value: 24,
  },
  {
    name: '4xl',
    token: 'radius-4xl',
    value: 32,
  },
  {
    name: 'full',
    token: 'radius-full',
    value: 9999,
  },
]
