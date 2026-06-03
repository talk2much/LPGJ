import * as React from 'react'

import assert from 'node:assert/strict'
import test from 'node:test'

import { PopoverClose, PopoverContent } from './popover'

function collectElementText(node: React.ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') {
    return String(node)
  }

  if (!React.isValidElement(node)) {
    return ''
  }

  return React.Children.toArray(node.props.children).map(collectElementText).join('')
}

function collectClassNames(node: React.ReactNode): string[] {
  if (!React.isValidElement(node)) {
    return []
  }

  return [
    typeof node.props.className === 'string' ? node.props.className : '',
    ...React.Children.toArray(node.props.children).flatMap(collectClassNames),
  ].filter(Boolean)
}

test('popover content renders semantic surface classes and trigger text', () => {
  const tree = (
    PopoverContent as unknown as {
      render: (props: React.ComponentProps<typeof PopoverContent>, ref: null) => React.ReactNode
    }
  ).render(
    {
      align: 'start',
      children: '快捷筛选',
    },
    null,
  )
  const classNames = collectClassNames(tree).join(' ')
  const text = collectElementText(tree)

  assert.match(classNames, /bg-popover/)
  assert.match(classNames, /text-popover-foreground/)
  assert.match(text, /快捷筛选/)
})

test('popover exposes close primitive for in-panel dismissal actions', () => {
  assert.ok(PopoverClose)
})
