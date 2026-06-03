import * as React from 'react'

import assert from 'node:assert/strict'
import test from 'node:test'

import { DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './dialog'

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

test('dialog content renders overlay, close action and structural slots', () => {
  const tree = (
    DialogContent as unknown as {
      render: (props: React.ComponentProps<typeof DialogContent>, ref: null) => React.ReactNode
    }
  ).render(
    {
      children: (
        <>
          <DialogHeader>
            <DialogTitle>确认提交审核？</DialogTitle>
            <DialogDescription>提交后不可撤回。</DialogDescription>
          </DialogHeader>
          <DialogFooter>底部操作</DialogFooter>
        </>
      ),
    },
    null,
  )
  const classNames = collectClassNames(tree).join(' ')
  const text = collectElementText(tree)

  assert.match(classNames, /max-w-lg/)
  assert.match(text, /确认提交审核？/)
  assert.match(text, /提交后不可撤回。/)
  assert.match(text, /关闭/)
})
