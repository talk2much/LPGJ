Component({
  options: {
    multipleSlots: true,
  },
  properties: {
    title: {
      type: String,
      value: '',
    },
    loading: {
      type: Boolean,
      value: false,
    },
    emptyText: {
      type: String,
      value: '',
    },
    errorText: {
      type: String,
      value: '',
    },
  },
})
