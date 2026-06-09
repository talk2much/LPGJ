import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { I18nProvider, ThemeProvider, Toaster, TooltipProvider } from '@lpgj/lp-design'

import App from './App.tsx'
import { merchantDesktopLocale, merchantDesktopMessages } from './i18n'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider locale={merchantDesktopLocale} messages={merchantDesktopMessages}>
      <ThemeProvider>
        <TooltipProvider>
          <App />
        </TooltipProvider>
        <Toaster position="top-right" richColors />
      </ThemeProvider>
    </I18nProvider>
  </StrictMode>,
)
