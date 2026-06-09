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
    locale: {
      type: String,
      value: defaultLocale,
    },
    messages: {
      type: Object,
      value: null,
    },
    tone: {
      type: String,
      value: 'neutral',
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
    'text,textKey,locale,messages': function updateText() {
      this.updateLocalizedText()
    },
  },
  methods: {
    updateLocalizedText() {
      const { locale, messages, text, textKey } = this.data
      const resolvedText = text || (textKey ? t(locale, textKey, undefined, messages) : '')

      if (this.data.resolvedText !== resolvedText) {
        this.setData({ resolvedText })
      }
    },
  },
})
