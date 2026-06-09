const fs = require('node:fs')
const path = require('node:path')
const automator = require('miniprogram-automator')

const autoDetectCliPath = () => {
  const candidates = [
    '/Applications/wechatwebdevtools.app/Contents/MacOS/cli',
    '/Applications/微信开发者工具.app/Contents/MacOS/cli',
  ]
  return candidates.find((item) => fs.existsSync(item)) || ''
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const createUserE2EContext = () => {
  const projectPath = path.resolve(__dirname, '../../..')
  const cliPath = process.env.WECHAT_DEVTOOLS_CLI || autoDetectCliPath()
  const apiBase = process.env.MINIAPP_API_BASE || 'http://localhost:3000'
  const hookTimeout = Number.parseInt(process.env.MINIAPP_E2E_HOOK_TIMEOUT || '120000', 10)

  let miniProgram

  const ensureBackendReady = async () => {
    // 假设 Hello api 用作健康检查：
    const res = await fetch(`${apiBase}/api/v1/hello`).catch(() => ({ ok: false }))
    if (!res.ok) {
      console.warn(`[mini-e2e] 后端 API 接口未就绪，继续执行小程序尝试...`)
    }
  }

  const setup = () => {
    if (typeof jest !== 'undefined' && typeof jest.setTimeout === 'function') {
      jest.setTimeout(hookTimeout)
    }

    beforeAll(async () => {
      if (!cliPath)
        throw new Error('缺少 WECHAT_DEVTOOLS_CLI，请先安装微信开发者工具并开启控制台命令')
      await ensureBackendReady()
      miniProgram = await automator.launch({
        cliPath,
        projectPath,
        headless: process.env.MINIPROGRAM_HEADLESS !== 'false', // 默认无头模式更稳定
        timeout: Number.parseInt(process.env.MINIPROGRAM_LAUNCH_TIMEOUT || '120000', 10),
      })
    }, hookTimeout)

    afterAll(async () => {
      if (miniProgram) {
        try {
          await miniProgram.close()
        } catch (error) {
          console.warn(`[mini-e2e] 关闭小程序连接失败（已忽略）: ${String(error)}`)
        }
      }
    }, hookTimeout)
  }

  const waitForPath = async (expectedPath, timeout = 25000) => {
    const start = Date.now()
    while (Date.now() - start < timeout) {
      try {
        const current = await miniProgram.currentPage()
        if (current?.path === expectedPath) return current
      } catch {
        // keep polling
      }
      await sleep(600)
    }
    const current = await miniProgram.currentPage()
    throw new Error(`路径未切换到 ${expectedPath}，当前: ${current?.path || 'unknown'}`)
  }

  const waitForSelector = async (page, selector, timeout = 12000) => {
    const start = Date.now()
    while (Date.now() - start < timeout) {
      const el = await page.$(selector)
      if (el) return el
      await sleep(500)
    }
    return null
  }

  const waitForText = async (page, selector, expectedText, timeout = 12000) => {
    const start = Date.now()
    while (Date.now() - start < timeout) {
      const el = await page.$(selector)
      if (el) {
        const text = await el.text()
        if (text.includes(expectedText)) {
          return { el, text }
        }
      }
      await sleep(500)
    }
    const el = await page.$(selector)
    const text = el ? await el.text() : ''
    throw new Error(
      `节点 ${selector} 在 ${timeout}ms 内未出现文本 ${expectedText}，当前文本: ${text || '<empty>'}`,
    )
  }

  return {
    setup,
    miniProgram: () => miniProgram,
    waitForPath,
    waitForSelector,
    waitForText,
  }
}

module.exports = {
  createUserE2EContext,
}
