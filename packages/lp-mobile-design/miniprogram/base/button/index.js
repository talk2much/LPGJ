Component({
  properties: {
    text: {
      type: String,
      value: '',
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
  methods: {
    handleTap(event) {
      if (this.data.disabled || this.data.loading) return
      this.triggerEvent('tap', event.detail)
    },
  },
})
