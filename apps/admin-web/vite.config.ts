import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@lpgj/contracts': new URL('../../packages/contracts/src/index.ts', import.meta.url).pathname,
    },
  },
})
