import * as React from 'react'

import { DatePicker, type DatePickerSingleProps } from '@lpgj/lp-design'

import { useLpFieldState } from '../context'
import { FieldShell, type FieldShellProps } from '../field-shell'
import { getFieldError, getFieldViewProps } from './field-utils'

type DateFieldProps = Omit<DatePickerSingleProps, 'defaultValue' | 'mode' | 'onChange' | 'value'> &
  Pick<FieldShellProps, 'description' | 'label' | 'required' | 'unit'>

function DateField({ description, label, required, unit, ...props }: DateFieldProps) {
  const { field, state } = useLpFieldState<Date | undefined>()
  const error = getFieldError(state.meta)
  const view = getFieldViewProps({ description, error })

  return (
    <FieldShell
      description={description}
      descriptionId={view.descriptionId}
      error={error}
      errorId={view.errorId}
      label={label}
      required={required}
      unit={unit}
    >
      <DatePicker
        mode="single"
        value={state.value}
        onChange={(value) => {
          field.handleChange(value)
          field.handleBlur()
        }}
        {...props}
      />
    </FieldShell>
  )
}

export { DateField }
export type { DateFieldProps }
