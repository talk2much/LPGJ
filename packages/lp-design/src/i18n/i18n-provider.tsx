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
    'analytics.charts': '图表区',
    'audit.decisionLegend': '审核决策',
    'audit.note': '审核备注',
    'audit.rejectReason': '拒绝原因',
    'audit.submit': '提交审核结果',
    'audit.submitting': '提交中',
    'breadcrumb.label': '面包屑',
    'common.cancel': '取消',
    'common.close': '关闭',
    'common.processing': '处理中',
    'common.retry': '重试',
    'datePicker.clear': '清空日期',
    'datePicker.placeholder.range': '选择日期范围',
    'datePicker.placeholder.single': '选择日期',
    'datePicker.rangeEnd': '结束日期',
    'filterBar.label': '筛选条件',
    'filterBar.reset': '清空筛选',
    'metricStrip.label': '指标摘要',
    'photo.inAlbum': '已入册',
    'photo.select': '选择照片',
    'photo.selected': '已选择',
    'photo.starred': '已标记',
    'quota.summary':
      '已选候选 {selectedCount} / {requiredCount}，上传完成 {uploadedCount} / {totalUploadCount}',
    'risk.critical': '严重风险',
    'risk.deadline': '处理时限：{deadline}',
    'risk.descriptionSeparator': '，',
    'risk.high': '高风险',
    'risk.low': '低风险',
    'risk.medium': '中风险',
    'risk.owner': '责任方：{owner}',
    'settings.unsavedChanges': '当前修改尚未保存',
    'theme.dark': '深色',
    'theme.light': '浅色',
    'theme.system': '跟随系统',
    'theme.toggle': '切换颜色模式',
    'upload.browse': '选择文件夹',
    'upload.prompt': '拖拽底片到这里，或选择文件夹',
    'upload.region': '底片上传',
    'upload.remove': '移除',
    'workbench.navigation': '主导航',
  },
  'en-US': {
    'analytics.charts': 'Charts',
    'audit.decisionLegend': 'Audit decision',
    'audit.note': 'Audit note',
    'audit.rejectReason': 'Rejection reason',
    'audit.submit': 'Submit audit result',
    'audit.submitting': 'Submitting',
    'breadcrumb.label': 'Breadcrumb',
    'common.cancel': 'Cancel',
    'common.close': 'Close',
    'common.processing': 'Processing',
    'common.retry': 'Retry',
    'datePicker.clear': 'Clear date',
    'datePicker.placeholder.range': 'Select date range',
    'datePicker.placeholder.single': 'Select date',
    'datePicker.rangeEnd': 'End date',
    'filterBar.label': 'Filter criteria',
    'filterBar.reset': 'Clear filters',
    'metricStrip.label': 'Metric summary',
    'photo.inAlbum': 'In album',
    'photo.select': 'Select photo',
    'photo.selected': 'Selected',
    'photo.starred': 'Starred',
    'quota.summary':
      'Selected candidates {selectedCount} / {requiredCount}, uploads complete {uploadedCount} / {totalUploadCount}',
    'risk.critical': 'Critical risk',
    'risk.deadline': 'Deadline: {deadline}',
    'risk.descriptionSeparator': ', ',
    'risk.high': 'High risk',
    'risk.low': 'Low risk',
    'risk.medium': 'Medium risk',
    'risk.owner': 'Owner: {owner}',
    'settings.unsavedChanges': 'Unsaved changes',
    'theme.dark': 'Dark',
    'theme.light': 'Light',
    'theme.system': 'System',
    'theme.toggle': 'Switch color mode',
    'upload.browse': 'Choose folder',
    'upload.prompt': 'Drag photos here, or choose a folder',
    'upload.region': 'Photo upload',
    'upload.remove': 'Remove',
    'workbench.navigation': 'Main navigation',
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
