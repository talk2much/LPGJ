import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const layers = ['base', 'business', 'templates']
const requiredFiles = ['index.js', 'index.json', 'index.wxml', 'index.wxss']

for (const layer of layers) {
  const layerDir = resolve(root, 'miniprogram', layer)
  if (!existsSync(layerDir)) {
    throw new Error(`Component layer is missing: miniprogram/${layer}`)
  }

  const componentNames = readdirSync(layerDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)

  if (componentNames.length === 0) {
    throw new Error(`Component layer has no components: miniprogram/${layer}`)
  }

  for (const componentName of componentNames) {
    const componentDir = resolve(layerDir, componentName)
    for (const file of requiredFiles) {
      const filePath = resolve(componentDir, file)
      if (!existsSync(filePath)) {
        throw new Error(`Component file is missing: miniprogram/${layer}/${componentName}/${file}`)
      }
    }

    const componentJson = JSON.parse(readFileSync(resolve(componentDir, 'index.json'), 'utf8'))
    if (componentJson.component !== true) {
      throw new Error(`index.json must set component=true: miniprogram/${layer}/${componentName}`)
    }
  }
}

console.log('WeChat miniapp design components verified.')
