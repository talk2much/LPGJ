import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { I18nProvider } from '../i18n'
import { FixedActionBar } from './fixed-action-bar'

describe('FixedActionBar', () => {
  it('shows summary, secondary actions, and triggers the primary action', async () => {
    const user = userEvent.setup()
    const onSave = vi.fn()
    const onPreview = vi.fn()

    render(
      <FixedActionBar
        primaryAction={{ label: '保存策略', onClick: onSave }}
        secondaryActions={[{ label: '预览效果', onClick: onPreview }]}
        summary="已修改 3 项二销策略"
      />,
    )

    expect(screen.getByText('已修改 3 项二销策略')).toBeVisible()

    await user.click(screen.getByRole('button', { name: '预览效果' }))
    await user.click(screen.getByRole('button', { name: '保存策略' }))

    expect(onPreview).toHaveBeenCalledTimes(1)
    expect(onSave).toHaveBeenCalledTimes(1)
  })

  it('keeps disabled reason and error visible when the primary action is unavailable', () => {
    render(
      <FixedActionBar
        error="保存失败，请稍后重试。"
        primaryAction={{
          disabled: true,
          disabledReason: '缺少必填的套餐名称。',
          label: '保存套餐',
          onClick: vi.fn(),
        }}
      />,
    )

    const button = screen.getByRole('button', { name: '保存套餐' })

    expect(button).toBeDisabled()
    expect(button).toHaveAccessibleDescription('缺少必填的套餐名称。')
    expect(screen.getByText('保存失败，请稍后重试。')).toBeVisible()
  })

  it('supports loading secondary actions with duplicate labels', () => {
    render(
      <FixedActionBar
        primaryAction={{ label: '保存', onClick: vi.fn() }}
        secondaryActions={[
          { id: 'preview-current', label: '预览', loading: true, onClick: vi.fn() },
          { id: 'preview-next', label: '预览', onClick: vi.fn() },
        ]}
      />,
    )

    expect(screen.getByRole('button', { name: /处理中/ })).toBeDisabled()
    expect(screen.getAllByRole('button', { name: '预览' })).toHaveLength(1)
  })

  it('uses localized loading text for actions', () => {
    render(
      <I18nProvider locale="en-US">
        <FixedActionBar primaryAction={{ label: 'Save', loading: true, onClick: vi.fn() }} />
      </I18nProvider>,
    )

    expect(screen.getByRole('button', { name: /Processing/ })).toBeDisabled()
  })
})
