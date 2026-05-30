import { expect, test } from '@playwright/test'

test.describe('User Miniapp', () => {
  test('should display hello from API', async ({ page }) => {
    await page.goto('http://localhost:10086/index.html')

    // Wait for the hello world response to load from the server
    await page.waitForTimeout(3000)
    console.log(await page.content())

    const helloText = page.locator('.hello-text')
    await expect(helloText).toContainText('world', { timeout: 10000 })
  })
})
