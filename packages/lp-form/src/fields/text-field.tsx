import * as React from 'react'

import { Input } from '@lpgj/lp-design'

import { useLpFieldState } from '../context'
import { FieldShell, type FieldShellProps } from '../field-shell'
import { getFieldError, getFieldViewProps } from './field-utils'

type TextFieldProps = Omit<
  React.ComponentPropsWithoutRef<typeof Input>,
  'name' | 'onBlur' | 'onChange' | 'value'
> &
  Pick<FieldShellProps, 'description' | 'label' | 'required' | 'unit'>

function TextField({ description, id, label, required, unit, ...props }: TextFieldProps) {
  const { field, state } = useLpFieldState<string>()
  const error = getFieldError(state.meta)
  const view = getFieldViewProps({ description, error })
  const inputId = id ?? field.name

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
        name={field.name}
        value={state.value ?? ''}
        onBlur={field.handleBlur}
        onChange={(event) => field.handleChange(event.currentTarget.value)}
        {...props}
      />
    </FieldShell>
  )
}

export { TextField }
export type { TextFieldProps }
