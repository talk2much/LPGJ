import * as React from 'react'

import { cn } from '../lib/utils'
import { formControlInlineClasses } from './form-control'

/** 用于表单单行文本、数值或文件输入的基础输入框。 */
const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => (
    <input
      className={cn(
        formControlInlineClasses,
        'py-1 file:border-0 file:bg-transparent file:text-sm file:font-medium',
        className,
      )}
      ref={ref}
      type={type}
      {...props}
    />
  ),
)
Input.displayName = 'Input'

export { Input }
