import React from 'react'
import ReactDOM from 'react-dom/client'

import { I18nProvider, ThemeProvider, Toaster, TooltipProvider } from '@lpgj/lp-design'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import App from './App.tsx'
import { adminWebLocale, adminWebMessages } from './i18n'
import './index.css'

const queryClient = new QueryClient()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <I18nProvider locale={adminWebLocale} messages={adminWebMessages}>
        <ThemeProvider>
          <TooltipProvider>
            <App />
          </TooltipProvider>
          <Toaster position="top-right" richColors />
        </ThemeProvider>
      </I18nProvider>
    </QueryClientProvider>
  </React.StrictMode>,
)
