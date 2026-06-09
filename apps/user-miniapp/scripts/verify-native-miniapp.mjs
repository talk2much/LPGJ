import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const requiredFiles = [
  'project.config.json',
  'src/app.js',
  'src/app.json',
  'src/app.wxss',
  'src/i18n.js',
  'src/pages/index/index.js',
  'src/pages/index/index.json',
  'src/pages/index/index.wxml',
  'src/pages/index/index.wxss',
]

for (const file of requiredFiles) {
  const absolutePath = resolve(root, file)
  if (!existsSync(absolutePath)) {
    throw new Error(`Native miniapp file is missing: ${file}`)
  }
}

const appJson = JSON.parse(readFileSync(resolve(root, 'src/app.json'), 'utf8'))
if (!Array.isArray(appJson.pages) || !appJson.pages.includes('pages/index/index')) {
  throw new Error('src/app.json must include pages/index/index')
}

console.log('Native WeChat miniapp structure verified.')
