import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const sourceRoot = resolve(dirname(fileURLToPath(import.meta.url)), 'surfaces')

const surfaceFiles = [
  'merchant-desktop/MerchantWorkspacePrototype.tsx',
  'overview/DemoOverview.tsx',
  'platform-admin/PlatformAdminPrototype.tsx',
]

describe('Product Demo component usage', () => {
  it('does not keep demo-local business UI primitives in platform surfaces', () => {
    const source = surfaceFiles
      .map((file) => readFileSync(resolve(sourceRoot, file), 'utf8'))
      .join('\n')

    expect(source).not.toMatch(/function SummaryCard/)
    expect(source).not.toMatch(/function PageHeader/)
    expect(source).not.toMatch(/<table\b/)
    expect(source).not.toMatch(/role="dialog"/)
    expect(source).not.toMatch(/fixed bottom/)
    expect(source).not.toMatch(/fixed .*right/)
  })
})
