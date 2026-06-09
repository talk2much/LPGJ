import * as React from 'react'

import { normalizeFormError } from './errors'

type FormErrorSummaryProps = {
  error?: React.ReactNode | unknown
}

function FormErrorSummary({ error }: FormErrorSummaryProps) {
  if (React.isValidElement(error)) {
    return <div role="alert">{error}</div>
  }

  const normalizedError = normalizeFormError(error)

  if (!normalizedError) {
    return null
  }

  return (
    <div
      className="mb-4 rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive"
      role="alert"
    >
      {normalizedError.message}
    </div>
  )
}

export { FormErrorSummary }
export type { FormErrorSummaryProps }
