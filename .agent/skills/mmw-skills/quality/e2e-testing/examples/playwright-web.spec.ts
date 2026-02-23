import { expect, test } from '@playwright/test'

/**
 * LoginPage: 使用 Page Object Model (POM) 封装登录逻辑
 * 减少样板代码，提高测试的可维护性
 */
class LoginPage {
  constructor(private page: any) {}

  async navigate() {
    await this.page.goto('/login')
  }

  async login(username: string, password: string) {
    // ✅ 使用 data-testid，避免 getByLabel 的多元素匹配问题
    await this.page.getByTestId('input-username').fill(username)
    await this.page.getByTestId('input-password').fill(password)
    await this.page.getByTestId('btn-login').click()
  }

  get errorMessage() {
    // ✅ Toast/Alert 必须使用 data-testid
    return this.page.getByTestId('toast-error')
  }
}

// Task: [F-01-E2E] 用户登录核心流程
test.describe('用户认证流程', () => {
  let loginPage: LoginPage

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page)
    await loginPage.navigate()
  })

  test('正常登录：输入正确的账号密码应跳转至控制台', async ({ page }) => {
    // 语义化接口调用，避免臃肿的 locator 逻辑
    await loginPage.login('testuser', 'password123')

    // ✅ 验证跳转 URL
    await expect(page).toHaveURL('/dashboard')
    // ✅ 使用 data-testid 验证欢迎消息，而非 getByText
    await expect(page.getByTestId('welcome-message')).toBeVisible()
  })

  test('异常登录：输入错误的账号密码应显示错误提示', async () => {
    await loginPage.login('wronguser', 'wrongpass')

    // ✅ 使用 data-testid 断言错误消息
    await expect(loginPage.errorMessage).toBeVisible()
  })
})

/**
 * ========================================
 * 选择器最佳实践参考
 * ========================================
 *
 * ✅ 推荐用法:
 * - page.getByTestId('btn-submit')          // 所有按钮
 * - page.getByTestId('status-published')    // 状态标签
 * - page.getByTestId('row-user-123')        // 表格行
 * - page.getByTestId('toast-success')       // Toast 消息
 * - page.getByLabel('用户名')                // 表单输入（如页面唯一）
 * - dialog.getByRole('button', { name: '确定' })  // 对话框内唯一按钮
 *
 * ❌ 禁止用法:
 * - page.getByText('提交')                   // 可能匹配多个元素
 * - page.getByRole('button', { name: /create|新建/i })  // 多语言正则
 * - page.locator('.btn-primary').first()    // .first() 兜底
 * - page.getByText(`${dynamicName}`)        // 依赖动态文本
 */
