import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { I18nProvider, useI18n } from './i18n-provider'

function I18nProbe() {
  const { formatDate, locale, t } = useI18n()

  return (
    <>
      <span>locale:{locale}</span>
      <span>{t('common.cancel')}</span>
      <span>{t('app.greeting', { name: 'LPGJ' })}</span>
      <span>{t('unknown.key')}</span>
      <time>{formatDate(new Date('2026-06-02'))}</time>
    </>
  )
}

describe('I18nProvider', () => {
  it('sets document language and resolves built-in, custom, and fallback messages', () => {
    render(
      <I18nProvider
        locale="en-US"
        messages={{
          'en-US': {
            'app.greeting': 'Hello, {name}',
          },
        }}
      >
        <I18nProbe />
      </I18nProvider>,
    )

    expect(document.documentElement).toHaveAttribute('lang', 'en-US')
    expect(screen.getByText('locale:en-US')).toBeVisible()
    expect(screen.getByText('Cancel')).toBeVisible()
    expect(screen.getByText('Hello, LPGJ')).toBeVisible()
    expect(screen.getByText('unknown.key')).toBeVisible()
    expect(screen.getByText('06/02/2026')).toBeVisible()
  })

  it('falls back to zh-CN when no provider is present', () => {
    render(<I18nProbe />)

    expect(screen.getByText('locale:zh-CN')).toBeVisible()
    expect(screen.getByText('取消')).toBeVisible()
  })
})
