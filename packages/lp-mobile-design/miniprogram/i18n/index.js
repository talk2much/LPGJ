const defaultLocale = 'zh-CN'

const defaultMessages = {
  'zh-CN': {
    'common.loading': '加载中',
    'common.processing': '处理中',
  },
  'en-US': {
    'common.loading': 'Loading',
    'common.processing': 'Processing',
  },
}

function resolveLocale(locale) {
  return defaultMessages[locale] ? locale : defaultLocale
}

function interpolate(message, values) {
  if (!values) return message

  return message.replace(/\{([A-Za-z0-9_]+)\}/g, (match, key) =>
    Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : match,
  )
}

function getMessage(locale, key, messages) {
  const resolvedLocale = resolveLocale(locale)

  return (
    (messages && messages[resolvedLocale] && messages[resolvedLocale][key]) ||
    (defaultMessages[resolvedLocale] && defaultMessages[resolvedLocale][key]) ||
    (messages && messages[defaultLocale] && messages[defaultLocale][key]) ||
    (defaultMessages[defaultLocale] && defaultMessages[defaultLocale][key]) ||
    key
  )
}

function t(locale, key, values, messages) {
  return interpolate(getMessage(locale, key, messages), values)
}

module.exports = {
  defaultLocale,
  defaultMessages,
  getMessage,
  resolveLocale,
  t,
}
