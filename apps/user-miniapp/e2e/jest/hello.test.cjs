const { createUserE2EContext } = require('./helpers/user-context.cjs')

describe('User Miniapp Hello E2E', () => {
  const ctx = createUserE2EContext()
  ctx.setup()

  test('小程序页面能够成功渲染并在请求 API 后展示 world', async () => {
    // 微信开发者工具初始化后应该停留在 pages/index/index
    const page = await ctx.waitForPath('pages/index/index')

    // 等待 3 秒，让 taro-react 获取数据并挂载
    await new Promise((resolve) => setTimeout(resolve, 3000))

    // 获取 .hello-text 节点
    const helloTextElement = await page.$('.hello-text')
    expect(helloTextElement).toBeTruthy()

    // 获取组件的内容，验证包含 world
    const text = await helloTextElement.text()
    expect(text).toContain('world')
  })
})
