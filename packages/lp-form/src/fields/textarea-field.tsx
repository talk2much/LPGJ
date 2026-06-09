import * as React from 'react'

import { Textarea } from '@lpgj/lp-design'

import { useLpFieldState } from '../context'
import { FieldShell, type FieldShellProps } from '../field-shell'
import { getFieldError, getFieldViewProps } from './field-utils'

type TextareaFieldProps = Omit<
  React.ComponentPropsWithoutRef<typeof Textarea>,
  'name' | 'onBlur' | 'onChange' | 'value'
> &
  Pick<FieldShellProps, 'description' | 'label' | 'required' | 'unit'>

function TextareaField({ description, id, label, required, unit, ...props }: TextareaFieldProps) {
  const { field, state } = useLpFieldState<string>()
  const error = getFieldError(state.meta)
  const view = getFieldViewProps({ description, error })
  const textareaId = id ?? field.name

  return (
    <FieldShell
      description={description}
      descriptionId={view.descriptionId}
      error={error}
      errorId={view.errorId}
      htmlFor={textareaId}
      label={label}
      required={required}
      unit={unit}
    >
      <Textarea
        aria-describedby={view.ariaDescribedBy}
        aria-invalid={Boolean(error)}
        id={textareaId}
        name={field.name}
        value={state.value ?? ''}
        onBlur={field.handleBlur}
        onChange={(event) => field.handleChange(event.currentTarget.value)}
        {...props}
      />
    </FieldShell>
  )
}

export { TextareaField }
export type { TextareaFieldProps }
