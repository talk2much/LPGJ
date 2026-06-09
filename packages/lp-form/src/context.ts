import { type AnyFieldApi, createFormHookContexts, useStore } from '@tanstack/react-form'

const { fieldContext, formContext, useFieldContext, useFormContext } = createFormHookContexts()

function useLpFieldState<TValue>() {
  const field = useFieldContext<TValue>()
  const state = useStore(field.store, (currentState) => currentState)

  return { field: field as AnyFieldApi, state }
}

export { fieldContext, formContext, useFieldContext, useFormContext, useLpFieldState }
