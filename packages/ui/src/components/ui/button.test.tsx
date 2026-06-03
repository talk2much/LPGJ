import * as React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

import assert from 'node:assert/strict'
import test from 'node:test'

import { Button, buttonVariants } from './button'

test('buttonVariants aligns default web baseline size language', () => {
  const classes = buttonVariants({ size: 'default', variant: 'default' })

  assert.match(classes, /h-\[var\(--component-button-height-default\)\]/)
  assert.match(classes, /min-w-\[var\(--component-button-height-default\)\]/)
  assert.match(classes, /rounded-\[var\(--component-button-radius-default\)\]/)
  assert.match(classes, /text-\[length:var\(--component-button-font-size-default\)\]/)
})

test('button size variants use size-linked radius tokens', () => {
  assert.match(buttonVariants({ size: 'sm' }), /rounded-\[var\(--component-button-radius-sm\)\]/)
  assert.match(buttonVariants({ size: 'lg' }), /rounded-\[var\(--component-button-radius-lg\)\]/)
  assert.match(
    buttonVariants({ size: 'icon' }),
    /rounded-\[var\(--component-button-radius-icon\)\]/,
  )
})

test('button color variants read from component button alias tokens', () => {
  assert.match(
    buttonVariants({ variant: 'secondary' }),
    /bg-\[color:var\(--component-button-secondary-bg\)\]/,
  )
  assert.match(
    buttonVariants({ variant: 'outline' }),
    /border-\[color:var\(--component-button-outline-border\)\]/,
  )
  assert.match(
    buttonVariants({ variant: 'ghost' }),
    /hover:bg-\[color:var\(--component-button-ghost-hover-bg\)\]/,
  )
  assert.match(
    buttonVariants({ variant: 'destructive' }),
    /bg-\[color:var\(--component-button-destructive-bg\)\]/,
  )
  assert.match(
    buttonVariants({ variant: 'link' }),
    /text-\[color:var\(--component-button-link-text\)\]/,
  )
})

test('loading button renders busy and disables interaction', () => {
  const html = renderToStaticMarkup(
    <Button loading loadingText="提交中">
      提交审核
    </Button>,
  )

  assert.match(html, /aria-busy="true"/)
  assert.match(html, /disabled=""/)
  assert.match(html, /animate-spin/)
  assert.match(html, /提交中/)
  assert.match(html, /component-button-spinner-size/)
})

test('leading and trailing icons wrap around button content', () => {
  const html = renderToStaticMarkup(
    <Button
      leadingIcon={<span data-icon="leading">L</span>}
      trailingIcon={<span data-icon="trailing">T</span>}
    >
      保存更改
    </Button>,
  )

  const leadingIndex = html.indexOf('data-icon="leading"')
  const contentIndex = html.indexOf('保存更改')
  const trailingIndex = html.indexOf('data-icon="trailing"')

  assert.notEqual(leadingIndex, -1)
  assert.notEqual(contentIndex, -1)
  assert.notEqual(trailingIndex, -1)
  assert.ok(leadingIndex < contentIndex)
  assert.ok(contentIndex < trailingIndex)
})
