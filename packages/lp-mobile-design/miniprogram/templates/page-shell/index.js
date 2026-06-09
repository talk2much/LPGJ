const { defaultLocale, t } = require('../../i18n')

Component({
  options: {
    multipleSlots: true,
  },
  properties: {
    title: {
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
    loading: {
      type: Boolean,
      value: false,
    },
    loadingText: {
      type: String,
      value: '',
    },
    emptyText: {
      type: String,
      value: '',
    },
    emptyTextKey: {
      type: String,
      value: '',
    },
    errorText: {
      type: String,
      value: '',
    },
    errorTextKey: {
      type: String,
      value: '',
    },
  },
  data: {
    resolvedEmptyText: '',
    resolvedErrorText: '',
    resolvedLoadingText: '',
  },
  lifetimes: {
    attached() {
      this.updateLocalizedText()
    },
  },
  observers: {
    'locale,messages,loadingText,emptyText,emptyTextKey,errorText,errorTextKey':
      function updateText() {
        this.updateLocalizedText()
      },
  },
  methods: {
    updateLocalizedText() {
      const { emptyText, emptyTextKey, errorText, errorTextKey, loadingText, locale, messages } =
        this.data
      const resolvedLoadingText = loadingText || t(locale, 'common.loading', undefined, messages)
      const resolvedEmptyText =
        emptyText || (emptyTextKey ? t(locale, emptyTextKey, undefined, messages) : '')
      const resolvedErrorText =
        errorText || (errorTextKey ? t(locale, errorTextKey, undefined, messages) : '')

      this.setData({
        resolvedEmptyText,
        resolvedErrorText,
        resolvedLoadingText,
      })
    },
  },
})
