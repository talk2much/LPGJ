const { createUserE2EContext } = require('./helpers/user-context.cjs')

describe('User Miniapp Hello E2E', () => {
  const ctx = createUserE2EContext()
  ctx.setup()

  test('小程序页面能够成功渲染并在请求 API 后展示 world', async () => {
    // 微信开发者工具初始化后应该停留在 pages/index/index
    const page = await ctx.waitForPath('pages/index/index')

    // 等待页面真实渲染出 API 返回文本，避免固定 sleep 造成慢或偶发失败。
    const { text } = await ctx.waitForText(page, '.hello-text', 'world')
    expect(text).toContain('world')
  })
})
