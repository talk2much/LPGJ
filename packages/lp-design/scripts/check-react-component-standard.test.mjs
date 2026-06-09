import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'

import { checkReactComponentStandard } from './check-react-component-standard.mjs'

const tempDirs = []

async function createFixture(files) {
  const rootDir = await mkdtemp(join(tmpdir(), 'lp-design-component-standard-'))
  tempDirs.push(rootDir)

  await Promise.all(
    Object.entries(files).map(([fileName, source]) => writeFile(join(rootDir, fileName), source)),
  )

  return rootDir
}

afterEach(async () => {
  await Promise.all(tempDirs.splice(0).map((dir) => rm(dir, { force: true, recursive: true })))
})

describe('checkReactComponentStandard', () => {
  it('accepts exported components with Chinese TSDoc and documented own props', async () => {
    const rootDir = await createFixture({
      'valid.tsx': `
import * as React from 'react'

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  /** 是否展示加载态。 */
  loading?: boolean
}

/** 用于提交主要操作的按钮组件。 */
function Button({ loading, ...props }: ButtonProps) {
  return <button aria-busy={loading || undefined} {...props} />
}

export { Button }
export type { ButtonProps }
`,
    })

    const result = await checkReactComponentStandard({
      rootDir,
      files: [join(rootDir, 'valid.tsx')],
    })

    expect(result.violations).toEqual([])
  })

  it('reports missing Chinese component summary and prop comments', async () => {
    const rootDir = await createFixture({
      'invalid.tsx': `
type BannerProps = {
  title: string
}

function Banner({ title }: BannerProps) {
  return <section>{title}</section>
}

export { Banner }
export type { BannerProps }
`,
    })

    const result = await checkReactComponentStandard({
      rootDir,
      files: [join(rootDir, 'invalid.tsx')],
    })

    expect(result.violations).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          code: 'missing-component-summary',
          filePath: join(rootDir, 'invalid.tsx'),
          name: 'Banner',
        }),
        expect.objectContaining({
          code: 'missing-prop-comment',
          filePath: join(rootDir, 'invalid.tsx'),
          name: 'BannerProps.title',
        }),
      ]),
    )
  })

  it('requires a Chinese exception comment for component files over 200 lines', async () => {
    const longSource = [
      'type PanelProps = {',
      '  /** 标题文本。 */',
      '  title: string',
      '}',
      '',
      '/** 用于展示内容分组的面板组件。 */',
      'function Panel({ title }: PanelProps) {',
      '  return <section>{title}</section>',
      '}',
      '',
      'export { Panel }',
      'export type { PanelProps }',
      ...Array.from({ length: 190 }, (_, index) => `const filler${index} = ${index}`),
    ].join('\n')
    const rootDir = await createFixture({ 'long.tsx': longSource })

    const result = await checkReactComponentStandard({
      rootDir,
      files: [join(rootDir, 'long.tsx')],
    })

    expect(result.violations).toEqual([
      expect.objectContaining({
        code: 'component-file-too-large',
        filePath: join(rootDir, 'long.tsx'),
      }),
    ])
  })
})
