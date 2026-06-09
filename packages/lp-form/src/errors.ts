type ServerFieldError = {
  field?: string
  path?: string | string[]
  message?: string
}

type NormalizedFormError = {
  message: string
}

type FieldErrorMap = Record<string, string[]>

function normalizeErrorPath(error: ServerFieldError) {
  if (Array.isArray(error.path)) {
    return error.path.filter(Boolean).join('.')
  }

  return error.field || error.path || ''
}

function normalizeFormError(error: unknown): NormalizedFormError | undefined {
  if (!error) return undefined

  if (typeof error === 'string') {
    return { message: error }
  }

  if (error instanceof Error) {
    return { message: error.message }
  }

  if (typeof error === 'object' && 'message' in error && typeof error.message === 'string') {
    return { message: error.message }
  }

  return { message: '表单提交失败，请稍后重试。' }
}

function mapServerErrorsToFields(errors: ServerFieldError[] = []): FieldErrorMap {
  return errors.reduce<FieldErrorMap>((fieldErrors, error) => {
    const field = normalizeErrorPath(error)
    const message = error.message

    if (!field || !message) return fieldErrors

    fieldErrors[field] = [...(fieldErrors[field] ?? []), message]
    return fieldErrors
  }, {})
}

export { mapServerErrorsToFields, normalizeFormError }
export type { FieldErrorMap, NormalizedFormError, ServerFieldError }
