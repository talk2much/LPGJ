import type { StorybookConfig } from '@storybook/react-vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const config: StorybookConfig = {
  stories: [
    '../src/**/*.mdx',
    '../src/**/*.stories.@(ts|tsx)',
    '../../lp-form/src/**/*.stories.@(ts|tsx)',
  ],
  addons: ['@storybook/addon-essentials', '@storybook/addon-a11y', '@storybook/addon-themes'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  async viteFinal(baseConfig) {
    const configDir = path.dirname(fileURLToPath(import.meta.url))
    const packageRoot = path.resolve(configDir, '..')
    const formPackageRoot = path.resolve(packageRoot, '../lp-form')

    return {
      ...baseConfig,
      plugins: [...(baseConfig.plugins ?? []), react(), tailwindcss()],
      resolve: {
        ...baseConfig.resolve,
        alias: {
          ...(baseConfig.resolve?.alias ?? {}),
          '@lpgj/lp-design': path.resolve(packageRoot, 'src/index.ts'),
          '@lpgj/lp-form': path.resolve(formPackageRoot, 'src/index.ts'),
        },
      },
      server: {
        ...baseConfig.server,
        fs: {
          ...baseConfig.server?.fs,
          allow: [...(baseConfig.server?.fs?.allow ?? []), packageRoot, formPackageRoot],
        },
      },
    }
  },
}

export default config
