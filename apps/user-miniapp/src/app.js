const { locale, messages, t } = require('./i18n')

App({
  globalData: {
    apiBase: 'http://localhost:3000',
    locale,
    messages,
    t,
  },
})
