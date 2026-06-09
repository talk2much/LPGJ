import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { Checkbox } from './checkbox'
import { Input } from './input'
import { RadioGroup, RadioGroupItem } from './radio-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select'
import { Switch } from './switch'
import { Textarea } from './textarea'

describe('form controls', () => {
  it('renders input with the shared form control baseline', () => {
    render(<Input placeholder="请输入客户姓名" />)

    const input = screen.getByPlaceholderText('请输入客户姓名')
    expect(input).toHaveClass('bg-card')
    expect(input.className).toMatch(/--control-height-default/)
    expect(input.className).toMatch(/--control-radius-default/)
  })

  it('renders textarea with the multiline form control baseline', () => {
    render(<Textarea defaultValue="请补充返修说明" />)

    const textarea = screen.getByDisplayValue('请补充返修说明')
    expect(textarea).toHaveClass('min-h-24', 'leading-6', 'bg-card')
  })

  it('renders checkbox, radio, and switch as accessible checked controls', () => {
    render(
      <>
        <Checkbox checked aria-label="确认协议" />
        <RadioGroup defaultValue="approve" aria-label="审核结果">
          <RadioGroupItem value="approve" aria-label="通过" />
        </RadioGroup>
        <Switch checked aria-label="启用自动提醒" />
      </>,
    )

    expect(screen.getByRole('checkbox', { name: '确认协议' })).toHaveAttribute(
      'data-state',
      'checked',
    )
    expect(screen.getByRole('radiogroup', { name: '审核结果' })).toBeVisible()
    expect(screen.getByRole('radio', { name: '通过' })).toHaveAttribute('data-state', 'checked')
    expect(screen.getByRole('switch', { name: '启用自动提醒' })).toHaveAttribute(
      'data-state',
      'checked',
    )
  })

  it('uses the shared trigger baseline and selectable content for select', async () => {
    const user = userEvent.setup()

    render(
      <Select>
        <SelectTrigger aria-label="处理状态">
          <SelectValue placeholder="请选择处理状态" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="pending">待处理</SelectItem>
        </SelectContent>
      </Select>,
    )

    const trigger = screen.getByRole('combobox', { name: '处理状态' })
    expect(trigger.className).toMatch(/--control-height-default/)
    expect(trigger.className).toMatch(/--control-radius-default/)
    expect(trigger).toHaveClass('bg-card')
    expect(screen.getByText('请选择处理状态')).toBeVisible()

    await user.click(trigger)
    expect(screen.getByRole('option', { name: '待处理' })).toBeVisible()
  })
})
