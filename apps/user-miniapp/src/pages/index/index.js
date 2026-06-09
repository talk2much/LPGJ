const { t } = require('../../i18n')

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
    message: t('user.index.loading'),
  },

  async onLoad() {
    wx.setNavigationBarTitle({ title: t('app.name') })

    try {
      const response = await requestHello()
      const hello = response?.data?.hello || response?.data?.body?.hello
      this.setData({ message: hello || 'world' })
    } catch {
      this.setData({ message: t('user.index.error') })
    }
  },
})
