import * as React from 'react'

import assert from 'node:assert/strict'
import test from 'node:test'

import { TooltipContent } from './tooltip'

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

test('tooltip content renders default styling and message', () => {
  const tree = (
    TooltipContent as unknown as {
      render: (props: React.ComponentProps<typeof TooltipContent>, ref: null) => React.ReactNode
    }
  ).render(
    {
      children: '请先补齐客户手机号',
    },
    null,
  )
  const classNames = collectClassNames(tree).join(' ')
  const text = collectElementText(tree)

  assert.match(classNames, /bg-primary/)
  assert.match(classNames, /text-primary-foreground/)
  assert.match(classNames, /data-\[state=closed\]:animate-out/)
  assert.match(classNames, /data-\[side=top\]:slide-in-from-bottom-2/)
  assert.match(text, /请先补齐客户手机号/)
})
