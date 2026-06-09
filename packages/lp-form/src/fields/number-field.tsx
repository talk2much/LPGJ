import * as React from 'react'

import { Input } from '@lpgj/lp-design'

import { useLpFieldState } from '../context'
import { FieldShell, type FieldShellProps } from '../field-shell'
import { getFieldError, getFieldViewProps } from './field-utils'

type NumberFieldProps = Omit<
  React.ComponentPropsWithoutRef<typeof Input>,
  'name' | 'onBlur' | 'onChange' | 'type' | 'value'
> &
  Pick<FieldShellProps, 'description' | 'label' | 'required' | 'unit'>

function NumberField({ description, id, label, required, unit, ...props }: NumberFieldProps) {
  const { field, state } = useLpFieldState<number | undefined>()
  const error = getFieldError(state.meta)
  const view = getFieldViewProps({ description, error })
  const inputId = id ?? field.name
  const value = typeof state.value === 'number' && Number.isFinite(state.value) ? state.value : ''

  return (
    <FieldShell
      description={description}
      descriptionId={view.descriptionId}
      error={error}
      errorId={view.errorId}
      htmlFor={inputId}
      label={label}
      required={required}
      unit={unit}
    >
      <Input
        aria-describedby={view.ariaDescribedBy}
        aria-invalid={Boolean(error)}
        id={inputId}
        inputMode="decimal"
        name={field.name}
        type="number"
        value={value}
        onBlur={field.handleBlur}
        onChange={(event) => {
          const nextValue = event.currentTarget.value

          field.handleChange(nextValue === '' ? undefined : event.currentTarget.valueAsNumber)
        }}
        {...props}
      />
    </FieldShell>
  )
}

export { NumberField }
export type { NumberFieldProps }
