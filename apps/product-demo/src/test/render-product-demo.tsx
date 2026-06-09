import type { ReactElement } from 'react'

import { I18nProvider, ThemeProvider, TooltipProvider } from '@lpgj/lp-design'
import { render } from '@testing-library/react'

import { productDemoLocale, productDemoMessages } from '../i18n'

function renderProductDemo(ui: ReactElement) {
  window.history.pushState(null, '', '/')

  return render(
    <I18nProvider locale={productDemoLocale} messages={productDemoMessages}>
      <ThemeProvider>
        <TooltipProvider>{ui}</TooltipProvider>
      </ThemeProvider>
    </I18nProvider>,
  )
}

export { renderProductDemo }
