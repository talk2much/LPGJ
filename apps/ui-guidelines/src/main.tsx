import React from 'react'
import ReactDOM from 'react-dom/client'

import { ThemeProvider, Toaster } from '@lpgj/lp-design'

import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider defaultTheme="light" storageKey="lpgj-ui-guidelines-theme">
      <App />
      <Toaster richColors />
    </ThemeProvider>
  </React.StrictMode>,
)
