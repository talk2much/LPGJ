const { defaultLocale, t } = require('../../i18n')

Component({
  properties: {
    text: {
      type: String,
      value: '',
    },
    textKey: {
      type: String,
      value: '',
    },
    loadingText: {
      type: String,
      value: '',
    },
    locale: {
      type: String,
      value: defaultLocale,
    },
    messages: {
      type: Object,
      value: null,
    },
    variant: {
      type: String,
      value: 'primary',
    },
    size: {
      type: String,
      value: 'md',
    },
    loading: {
      type: Boolean,
      value: false,
    },
    disabled: {
      type: Boolean,
      value: false,
    },
    block: {
      type: Boolean,
      value: false,
    },
    openType: {
      type: String,
      value: '',
    },
  },
  data: {
    resolvedText: '',
  },
  lifetimes: {
    attached() {
      this.updateLocalizedText()
    },
  },
  observers: {
    'text,textKey,loadingText,locale,messages,loading': function updateText() {
      this.updateLocalizedText()
    },
  },
  methods: {
    updateLocalizedText() {
      const { loading, loadingText, locale, messages, text, textKey } = this.data
      const explicitText = text || (textKey ? t(locale, textKey, undefined, messages) : '')
      const fallbackLoadingText = loadingText || t(locale, 'common.processing', undefined, messages)
      const resolvedText = loading && !explicitText ? fallbackLoadingText : explicitText

      if (this.data.resolvedText !== resolvedText) {
        this.setData({ resolvedText })
      }
    },
    handleTap(event) {
      if (this.data.disabled || this.data.loading) return
      this.triggerEvent('tap', event.detail)
    },
  },
})
