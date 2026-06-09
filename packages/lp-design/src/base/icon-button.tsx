import * as React from 'react'

import { cn } from '../lib/utils'
import { Button, type ButtonProps } from './button'

type IconButtonProps = Omit<
  ButtonProps,
  'aria-label' | 'children' | 'leadingIcon' | 'loadingText' | 'size' | 'trailingIcon'
> & {
  /** 图标按钮的可访问名称。 */
  label: string
  /** 按钮内展示的图标。 */
  icon: React.ReactNode
  /** 禁用按钮时向辅助技术说明的原因。 */
  disabledReason?: string
}

/** 用于表格、工具栏和行操作中只展示图标的可访问按钮。 */
const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, disabledReason, icon, label, disabled, ...props }, ref) => {
    const descriptionId = React.useId()

    return (
      <>
        <Button
          aria-describedby={disabledReason ? descriptionId : undefined}
          aria-label={label}
          className={cn('shrink-0', className)}
          disabled={disabled}
          ref={ref}
          size="icon"
          variant="ghost"
          {...props}
        >
          {icon}
        </Button>
        {disabledReason ? (
          <span className="sr-only" id={descriptionId}>
            {disabledReason}
          </span>
        ) : null}
      </>
    )
  },
)
IconButton.displayName = 'IconButton'

export { IconButton }
export type { IconButtonProps }
