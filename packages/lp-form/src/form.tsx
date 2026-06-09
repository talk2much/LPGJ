import { createFormHook } from '@tanstack/react-form'

import {
  fieldContext,
  formContext,
  useFieldContext,
  useFormContext,
  useLpFieldState,
} from './context'
import { CheckboxField } from './fields/checkbox-field'
import { DateField } from './fields/date-field'
import { NumberField } from './fields/number-field'
import { SelectField } from './fields/select-field'
import { TextField } from './fields/text-field'
import { TextareaField } from './fields/textarea-field'
import { SubmitButton } from './submit-button'

const { useAppForm: useLpForm } = createFormHook({
  fieldComponents: {
    CheckboxField,
    DateField,
    NumberField,
    SelectField,
    TextareaField,
    TextField,
  },
  fieldContext,
  formComponents: {
    SubmitButton,
  },
  formContext,
})

export { useFieldContext, useFormContext, useLpFieldState, useLpForm }
