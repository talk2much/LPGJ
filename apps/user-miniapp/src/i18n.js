const locale = 'zh-CN'

const messages = {
  'zh-CN': {
    'app.name': '旅拍管家',
    'user.index.error': '加载失败',
    'user.index.loading': '加载中...',
  },
}

function interpolate(message, values) {
  if (!values) return message

  return message.replace(/\{([A-Za-z0-9_]+)\}/g, (match, key) =>
    Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : match,
  )
}

function t(key, values) {
  return interpolate(messages[locale][key] || key, values)
}

module.exports = {
  locale,
  messages,
  t,
}
