import * as React from 'react'

import { Checkbox } from '@lpgj/lp-design'

import { useLpFieldState } from '../context'
import { FieldShell, type FieldShellProps } from '../field-shell'
import { getFieldError, getFieldViewProps } from './field-utils'

type CheckboxFieldProps = Pick<FieldShellProps, 'description' | 'label' | 'required' | 'unit'> & {
  disabled?: boolean
  id?: string
}

function CheckboxField({ description, disabled, id, label, required, unit }: CheckboxFieldProps) {
  const { field, state } = useLpFieldState<boolean>()
  const error = getFieldError(state.meta)
  const view = getFieldViewProps({ description, error })
  const checkboxId = id ?? field.name

  return (
    <FieldShell
      description={description}
      descriptionId={view.descriptionId}
      error={error}
      errorId={view.errorId}
      htmlFor={checkboxId}
      label={label}
      required={required}
      unit={unit}
    >
      <Checkbox
        aria-describedby={view.ariaDescribedBy}
        aria-invalid={Boolean(error)}
        checked={Boolean(state.value)}
        disabled={disabled}
        id={checkboxId}
        name={field.name}
        onBlur={field.handleBlur}
        onCheckedChange={(checked) => field.handleChange(checked === true)}
      />
    </FieldShell>
  )
}

export { CheckboxField }
export type { CheckboxFieldProps }
