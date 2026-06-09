import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { I18nProvider } from '../i18n'
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from './drawer'

describe('Drawer', () => {
  it('opens the default right-side sheet with title, description, and close action', async () => {
    const user = userEvent.setup()

    render(
      <Drawer>
        <DrawerTrigger asChild>
          <button type="button">查看订单详情</button>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>订单详情</DrawerTitle>
            <DrawerDescription>查看上下文详情</DrawerDescription>
          </DrawerHeader>
        </DrawerContent>
      </Drawer>,
    )

    await user.click(screen.getByRole('button', { name: '查看订单详情' }))

    const dialog = screen.getByRole('dialog', { name: '订单详情' })
    expect(dialog).toBeVisible()
    expect(dialog).toHaveClass('w-[min(100%,24rem)]', 'border-l')
    expect(screen.getByText('查看上下文详情')).toBeVisible()
    expect(screen.getByRole('button', { name: '关闭' })).toBeVisible()
  })

  it('uses bottom-sheet layout classes when requested', async () => {
    const user = userEvent.setup()

    render(
      <Drawer>
        <DrawerTrigger asChild>
          <button type="button">打开筛选面板</button>
        </DrawerTrigger>
        <DrawerContent side="bottom">
          <DrawerTitle>筛选面板</DrawerTitle>
          <DrawerDescription>选择筛选条件</DrawerDescription>
        </DrawerContent>
      </Drawer>,
    )

    await user.click(screen.getByRole('button', { name: '打开筛选面板' }))

    expect(screen.getByRole('dialog', { name: '筛选面板' })).toHaveClass('rounded-t-lg', 'border-t')
  })

  it('uses localized close action label', async () => {
    const user = userEvent.setup()

    render(
      <I18nProvider locale="en-US">
        <Drawer>
          <DrawerTrigger asChild>
            <button type="button">Open details</button>
          </DrawerTrigger>
          <DrawerContent>
            <DrawerTitle>Order details</DrawerTitle>
            <DrawerDescription>Review order context</DrawerDescription>
          </DrawerContent>
        </Drawer>
      </I18nProvider>,
    )

    await user.click(screen.getByRole('button', { name: 'Open details' }))

    expect(screen.getByRole('button', { name: 'Close' })).toBeVisible()
  })
})
