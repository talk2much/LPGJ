import * as React from 'react'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@lpgj/lp-design'

import { useLpFieldState } from '../context'
import { FieldShell, type FieldShellProps } from '../field-shell'
import { getFieldError, getFieldViewProps } from './field-utils'

type SelectFieldOption = {
  disabled?: boolean
  label: React.ReactNode
  value: string
}

type SelectFieldProps = Pick<FieldShellProps, 'description' | 'label' | 'required' | 'unit'> & {
  disabled?: boolean
  options: SelectFieldOption[]
  placeholder?: string
}

function SelectField({
  description,
  disabled,
  label,
  options,
  placeholder,
  required,
  unit,
}: SelectFieldProps) {
  const { field, state } = useLpFieldState<string | undefined>()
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
      <Select
        disabled={disabled}
        name={field.name}
        value={state.value ?? ''}
        onValueChange={(value) => field.handleChange(value)}
      >
        <SelectTrigger
          aria-describedby={view.ariaDescribedBy}
          aria-invalid={Boolean(error)}
          onBlur={field.handleBlur}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem disabled={option.disabled} key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </FieldShell>
  )
}

export { SelectField }
export type { SelectFieldOption, SelectFieldProps }
