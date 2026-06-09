import * as React from 'react'

import { Button, type ButtonProps } from '@lpgj/lp-design'
import { useStore } from '@tanstack/react-form'

import { useFormContext } from './context'

type SubmitButtonProps = Omit<ButtonProps, 'type'> & {
  processingText?: string
}

function SubmitButton({
  children,
  disabled,
  processingText = '处理中',
  ...props
}: SubmitButtonProps) {
  const form = useFormContext()
  const [canSubmit, isPristine, isSubmitting] = useStore(form.store, (state) => [
    state.canSubmit,
    state.isPristine,
    state.isSubmitting,
  ])
  const isDisabled = disabled || isSubmitting || !canSubmit || isPristine

  return (
    <Button
      disabled={isDisabled}
      loading={isSubmitting}
      loadingText={processingText}
      type="submit"
      {...props}
    >
      {children}
    </Button>
  )
}

export { SubmitButton }
export type { SubmitButtonProps }
