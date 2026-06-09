import type { I18nMessages, Locale } from '@lpgj/lp-design'

const adminWebLocale: Locale = 'zh-CN'

const adminWebMessages: Partial<Record<Locale, I18nMessages>> = {
  'en-US': {
    'admin.api.connected': 'Connected',
    'admin.api.description': 'This page keeps the existing hello API health check.',
    'admin.api.loading': 'Requesting...',
    'admin.api.pending': 'Pending',
    'admin.api.refresh': 'Check again',
    'admin.api.title': 'API connection status',
    'admin.shell.subtitle': 'Platform management entry',
    'admin.shell.title': 'Admin Web',
  },
  'zh-CN': {
    'admin.api.connected': '已连接',
    'admin.api.description': '当前页面保留原有 hello 接口探活能力。',
    'admin.api.loading': '请求中...',
    'admin.api.pending': '待确认',
    'admin.api.refresh': '重新检查',
    'admin.api.title': 'API 连接状态',
    'admin.shell.subtitle': '后台管理入口',
    'admin.shell.title': 'Admin Web',
  },
}

export { adminWebLocale, adminWebMessages }
