import js from '@eslint/js'
import tseslint from 'typescript-eslint'

export default [
  {
    ignores: [
      '**/node_modules/**',
      '**/.next/**',
      '**/dist/**',
      'apps/miniprogram/dist/**',
      '**/.turbo/**',
      '**/dist-electron/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
]
