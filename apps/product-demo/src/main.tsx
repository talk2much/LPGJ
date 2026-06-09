import React from 'react'
import ReactDOM from 'react-dom/client'

import { I18nProvider, ThemeProvider, Toaster, TooltipProvider } from '@lpgj/lp-design'

import App from './App'
import { productDemoLocale, productDemoMessages } from './i18n'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <I18nProvider locale={productDemoLocale} messages={productDemoMessages}>
      <ThemeProvider>
        <TooltipProvider>
          <App />
        </TooltipProvider>
        <Toaster position="top-right" richColors />
      </ThemeProvider>
    </I18nProvider>
  </React.StrictMode>,
)
