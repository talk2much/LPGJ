import * as React from 'react'

type FieldMeta = {
  errors?: unknown[]
  isTouched?: boolean
}

type FieldViewProps = {
  description?: React.ReactNode
  error?: string
}

function toErrorMessage(error: unknown): string | undefined {
  if (!error) {
    return undefined
  }

  if (typeof error === 'string') {
    return error
  }

  if (error instanceof Error) {
    return error.message
  }

  if (typeof error === 'object' && 'message' in error) {
    const message = (error as { message?: unknown }).message

    return typeof message === 'string' ? message : undefined
  }

  return undefined
}

function getFieldError(meta: FieldMeta): string | undefined {
  return meta.errors?.map(toErrorMessage).find(Boolean)
}

function getFieldViewProps({ description, error }: FieldViewProps): {
  ariaDescribedBy: string | undefined
  descriptionId: string
  errorId: string
} {
  const id = React.useId()
  const descriptionId = `${id}-description`
  const errorId = `${id}-error`
  const ariaDescribedBy = [description ? descriptionId : undefined, error ? errorId : undefined]
    .filter(Boolean)
    .join(' ')

  return {
    ariaDescribedBy: ariaDescribedBy || undefined,
    descriptionId,
    errorId,
  }
}

export { getFieldError, getFieldViewProps }
