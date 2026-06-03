import * as React from 'react'

import assert from 'node:assert/strict'
import test from 'node:test'

import { DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from './drawer'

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

test('drawer renders right side sheet classes by default', () => {
  const tree = (
    DrawerContent as unknown as {
      render: (props: React.ComponentProps<typeof DrawerContent>, ref: null) => React.ReactNode
    }
  ).render(
    {
      children: (
        <DrawerHeader>
          <DrawerTitle>订单详情</DrawerTitle>
          <DrawerDescription>查看上下文详情</DrawerDescription>
        </DrawerHeader>
      ),
    },
    null,
  )
  const classNames = collectClassNames(tree).join(' ')
  const text = collectElementText(tree)

  assert.match(classNames, /w-\[min\(100%,24rem\)\]/)
  assert.match(classNames, /border-l/)
  assert.match(text, /订单详情/)
  assert.match(text, /关闭/)
})

test('drawer supports bottom sheet variant', () => {
  const tree = (
    DrawerContent as unknown as {
      render: (props: React.ComponentProps<typeof DrawerContent>, ref: null) => React.ReactNode
    }
  ).render(
    {
      side: 'bottom',
      children: '筛选面板',
    },
    null,
  )
  const classNames = collectClassNames(tree).join(' ')
  const text = collectElementText(tree)

  assert.match(classNames, /rounded-t-lg/)
  assert.match(classNames, /border-t/)
  assert.match(text, /筛选面板/)
})
