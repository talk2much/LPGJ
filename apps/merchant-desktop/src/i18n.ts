import type { I18nMessages, Locale } from '@lpgj/lp-design'

const merchantDesktopLocale: Locale = 'zh-CN'

const merchantDesktopMessages: Partial<Record<Locale, I18nMessages>> = {
  'en-US': {
    'merchant.card.badge': 'Electron',
    'merchant.card.body':
      'Future business pages should reuse components from @lpgj/lp-design first, avoiding duplicated UI infrastructure across clients.',
    'merchant.card.cta': 'Prepare business features',
    'merchant.card.description':
      'This page verifies Electron renderer, Tailwind, and theme switching.',
    'merchant.card.title': 'Desktop client is connected to shared UI',
    'merchant.shell.subtitle': 'PC client base shell',
    'merchant.shell.title': 'Merchant Desktop',
  },
  'zh-CN': {
    'merchant.card.badge': 'Electron',
    'merchant.card.body':
      '后续业务页面优先从 @lpgj/lp-design 复用组件，避免各端重复维护 UI 基础设施。',
    'merchant.card.cta': '准备接入业务功能',
    'merchant.card.description': '当前页面用于验证 Electron renderer、Tailwind 和主题切换。',
    'merchant.card.title': '桌面端已接入共享 UI',
    'merchant.shell.subtitle': 'PC 客户端基础壳层',
    'merchant.shell.title': '商户桌面端',
  },
}

export { merchantDesktopLocale, merchantDesktopMessages }
