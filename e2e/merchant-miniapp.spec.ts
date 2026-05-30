import { expect, test } from '@playwright/test'

test('has text in merchant miniapp H5', async ({ page }) => {
  await page.goto('http://localhost:10087/')
  await expect(page.locator('text=Hello world!')).toBeVisible({ timeout: 15000 })
})
