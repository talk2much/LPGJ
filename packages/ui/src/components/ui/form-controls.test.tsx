import { renderToStaticMarkup } from 'react-dom/server'

import assert from 'node:assert/strict'
import test from 'node:test'

import { Checkbox } from './checkbox'
import { Input } from './input'
import { RadioGroup, RadioGroupItem } from './radio-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select'
import { Switch } from './switch'
import { Textarea } from './textarea'

test('input aligns with shared form control baseline', () => {
  const html = renderToStaticMarkup(<Input placeholder="请输入客户姓名" />)

  assert.match(html, /--control-height-default/)
  assert.match(html, /--control-radius-default/)
  assert.match(html, /bg-card/)
  assert.match(html, /placeholder="请输入客户姓名"/)
})

test('textarea uses multiline form control baseline', () => {
  const html = renderToStaticMarkup(<Textarea defaultValue="请补充返修说明" />)

  assert.match(html, /min-h-24/)
  assert.match(html, /leading-6/)
  assert.match(html, /bg-card/)
})

test('checkbox, radio and switch render accessible primitives', () => {
  const checkboxHtml = renderToStaticMarkup(<Checkbox checked />)
  const radioHtml = renderToStaticMarkup(
    <RadioGroup defaultValue="approve">
      <RadioGroupItem value="approve" />
    </RadioGroup>,
  )
  const switchHtml = renderToStaticMarkup(<Switch checked />)

  assert.match(checkboxHtml, /data-state="checked"/)
  assert.match(radioHtml, /radiogroup/)
  assert.match(radioHtml, /type="button"/)
  assert.match(switchHtml, /role="switch"/)
  assert.match(switchHtml, /data-state="checked"/)
})

test('select trigger reuses shared form trigger classes', () => {
  const html = renderToStaticMarkup(
    <Select>
      <SelectTrigger>
        <SelectValue placeholder="请选择处理状态" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="pending">待处理</SelectItem>
      </SelectContent>
    </Select>,
  )

  assert.match(html, /--control-height-default/)
  assert.match(html, /--control-radius-default/)
  assert.match(html, /bg-card/)
  assert.match(html, /data-\[disabled\]:bg-muted/)
  assert.match(html, /data-\[disabled\]:\[&_svg\]:text-\[color:var\(--text-disabled\)\]/)
  assert.match(html, /text-foreground data-\[placeholder\]:text-muted-foreground/)
  assert.match(html, /请选择处理状态/)
})
