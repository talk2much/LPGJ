import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './table'

describe('Table', () => {
  it('renders semantic table sections and cells', () => {
    render(
      <Table aria-label="商户列表">
        <TableHeader>
          <TableRow>
            <TableHead>商户名称</TableHead>
            <TableHead>状态</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>上海旅拍</TableCell>
            <TableCell>合作中</TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    )

    expect(screen.getByRole('table', { name: '商户列表' })).toBeVisible()
    expect(screen.getByRole('columnheader', { name: '商户名称' })).toBeVisible()
    expect(screen.getByRole('cell', { name: '上海旅拍' })).toBeVisible()
  })

  it('keeps the public table surface and row classes stable', () => {
    render(
      <Table aria-label="任务列表" className="min-w-[48rem]">
        <TableBody>
          <TableRow className="data-row">
            <TableCell>待分配</TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    )

    expect(screen.getByRole('table', { name: '任务列表' })).toHaveClass('w-full', 'min-w-[48rem]')
    expect(screen.getByRole('row')).toHaveClass('border-b', 'data-row')
  })
})
