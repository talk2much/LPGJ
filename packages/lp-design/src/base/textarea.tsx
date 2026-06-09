import * as React from 'react'

import { cn } from '../lib/utils'
import { formControlMultilineClasses } from './form-control'

/** 用于多行文本输入的基础文本域。 */
const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea className={cn(formControlMultilineClasses, className)} ref={ref} {...props} />
))
Textarea.displayName = 'Textarea'

export { Textarea }
