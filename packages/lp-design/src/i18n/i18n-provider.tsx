import * as React from 'react'

type Locale = 'zh-CN' | 'en-US'

type I18nValues = Record<string, string | number>

type I18nMessages = Record<string, string>

type I18nProviderProps = {
  /** 当前界面语言。 */
  locale?: Locale
  /** 应用或页面覆盖的文案字典。 */
  messages?: Partial<Record<Locale, I18nMessages>>
  /** 日期格式化选项。 */
  dateFormatOptions?: Intl.DateTimeFormatOptions
  /** 子节点。 */
  children: React.ReactNode
}

type I18nContextValue = {
  /** 当前界面语言。 */
  locale: Locale
  /** 读取本地化文案。 */
  t: (key: string, values?: I18nValues) => string
  /** 按当前语言格式化日期。 */
  formatDate: (value?: Date) => string
}

const defaultLocale: Locale = 'zh-CN'

const defaultDateFormatOptions: Intl.DateTimeFormatOptions = {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
}

const defaultMessages: Record<Locale, I18nMessages> = {
  'zh-CN': {
    'common.cancel': '取消',
    'common.close': '关闭',
    'common.processing': '处理中',
    'datePicker.clear': '清空日期',
    'datePicker.placeholder.range': '选择日期范围',
    'datePicker.placeholder.single': '选择日期',
    'datePicker.rangeEnd': '结束日期',
    'theme.dark': '深色',
    'theme.light': '浅色',
    'theme.system': '跟随系统',
    'theme.toggle': '切换颜色模式',
  },
  'en-US': {
    'common.cancel': 'Cancel',
    'common.close': 'Close',
    'common.processing': 'Processing',
    'datePicker.clear': 'Clear date',
    'datePicker.placeholder.range': 'Select date range',
    'datePicker.placeholder.single': 'Select date',
    'datePicker.rangeEnd': 'End date',
    'theme.dark': 'Dark',
    'theme.light': 'Light',
    'theme.system': 'System',
    'theme.toggle': 'Switch color mode',
  },
}

const defaultContext: I18nContextValue = {
  formatDate: (value) => formatI18nDateValue(value, defaultLocale),
  locale: defaultLocale,
  t: (key, values) => interpolate(defaultMessages[defaultLocale][key] ?? key, values),
}

const I18nContext = React.createContext<I18nContextValue>(defaultContext)

function interpolate(message: string, values?: I18nValues) {
  if (!values) {
    return message
  }

  return message.replace(/\{([A-Za-z0-9_]+)\}/g, (match, key: string) =>
    Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : match,
  )
}

function getMessage(locale: Locale, key: string, messages?: Partial<Record<Locale, I18nMessages>>) {
  return (
    messages?.[locale]?.[key] ??
    defaultMessages[locale]?.[key] ??
    messages?.[defaultLocale]?.[key] ??
    defaultMessages[defaultLocale]?.[key] ??
    key
  )
}

function formatI18nDateValue(
  value: Date | undefined,
  locale: Locale,
  options: Intl.DateTimeFormatOptions = defaultDateFormatOptions,
) {
  return value ? new Intl.DateTimeFormat(locale, options).format(value) : ''
}

/** 为 Web/Admin/Electron 共享组件提供界面语言、文案字典和日期格式化能力。 */
function I18nProvider({
  children,
  dateFormatOptions = defaultDateFormatOptions,
  locale = defaultLocale,
  messages,
}: I18nProviderProps) {
  React.useEffect(() => {
    const previousLang = document.documentElement.lang
    document.documentElement.lang = locale

    return () => {
      document.documentElement.lang = previousLang
    }
  }, [locale])

  const value = React.useMemo<I18nContextValue>(
    () => ({
      formatDate: (date) => formatI18nDateValue(date, locale, dateFormatOptions),
      locale,
      t: (key, values) => interpolate(getMessage(locale, key, messages), values),
    }),
    [dateFormatOptions, locale, messages],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

function useI18n() {
  return React.useContext(I18nContext)
}

export { I18nProvider, defaultLocale, defaultMessages, formatI18nDateValue, useI18n }
export type { I18nContextValue, I18nMessages, I18nProviderProps, I18nValues, Locale }
