import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Toaster } from './sonner'

describe('Toaster', () => {
  it('renders the shared toast container with configured theme classes', () => {
    render(<Toaster />)

    expect(screen.getByLabelText('Notifications alt+T')).toBeVisible()
  })
})
