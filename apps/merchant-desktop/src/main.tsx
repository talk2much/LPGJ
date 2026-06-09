import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { ThemeProvider, Toaster, TooltipProvider } from '@lpgj/lp-design'

import App from './App.tsx'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <TooltipProvider>
        <App />
      </TooltipProvider>
      <Toaster position="top-right" richColors />
    </ThemeProvider>
  </StrictMode>,
)
