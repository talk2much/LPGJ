const requestHello = () =>
  new Promise((resolve, reject) => {
    wx.request({
      url: 'http://localhost:3000/api/v1/hello',
      method: 'GET',
      success: resolve,
      fail: reject,
    })
  })

Page({
  data: {
    message: 'Loading...',
  },

  async onLoad() {
    try {
      const response = await requestHello()
      const hello = response?.data?.hello || response?.data?.body?.hello
      this.setData({ message: hello || 'world' })
    } catch {
      this.setData({ message: 'Error' })
    }
  },
})
