import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { I18nProvider } from '../i18n'
import { ErrorState } from './error-state'

describe('ErrorState', () => {
  it('announces the failure reason and retries when requested', async () => {
    const user = userEvent.setup()
    const onRetry = vi.fn()

    render(
      <ErrorState
        onRetry={onRetry}
        reason="任务调度服务暂时不可用。"
        retryLabel="重新加载"
        title="任务列表加载失败"
      />,
    )

    expect(screen.getByRole('alert')).toHaveTextContent('任务列表加载失败')
    expect(screen.getByText('任务调度服务暂时不可用。')).toBeVisible()

    await user.click(screen.getByRole('button', { name: '重新加载' }))
    expect(onRetry).toHaveBeenCalledTimes(1)
  })

  it('can render without a retry action for read-only error summaries', () => {
    render(<ErrorState reason="无法连接财务审核服务。" title="财务大盘加载失败" />)

    expect(screen.getByRole('alert')).toBeVisible()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('uses inline layout for compact error summaries', () => {
    render(<ErrorState inline reason="上传队列暂停。" title="上传失败" />)

    expect(screen.getByRole('alert')).toHaveClass('flex', 'px-3', 'py-2')
  })

  it('uses localized default retry label', () => {
    render(
      <I18nProvider locale="en-US">
        <ErrorState onRetry={vi.fn()} title="Upload failed" />
      </I18nProvider>,
    )

    expect(screen.getByRole('button', { name: 'Retry' })).toBeVisible()
  })
})
