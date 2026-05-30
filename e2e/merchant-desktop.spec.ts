import { expect, test } from '@playwright/test'
import path from 'path'
import { _electron as electron } from 'playwright'

test('launch electron app', async () => {
  const electronApp = await electron.launch({
    cwd: path.resolve(__dirname, '../apps/merchant-desktop'),
    args: ['dist-electron/main.js'],
  })

  const window = await electronApp.firstWindow()
  await expect(window).toHaveTitle(/Vite \+ React/)
  await electronApp.close()
})
