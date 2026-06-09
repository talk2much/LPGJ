import * as React from 'react'

import { Slot } from '@radix-ui/react-slot'
import { type VariantProps, cva } from 'class-variance-authority'
import { Loader2 } from 'lucide-react'

import { cn } from '../lib/utils'

const buttonVariants = cva(
  'relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-[var(--component-button-gap)] whitespace-nowrap rounded-[var(--component-button-radius-default)] border border-transparent px-[var(--component-button-padding-x-default)] text-[length:var(--component-button-font-size-default)] font-medium leading-none transition-[background-color,border-color,color,box-shadow] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:cursor-not-allowed data-[disabled]:pointer-events-none data-[disabled]:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-[var(--component-button-icon-size)] [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default:
          'bg-[color:var(--component-button-primary-bg)] text-[color:var(--component-button-primary-text)] shadow-sm hover:bg-[color:var(--component-button-primary-hover-bg)] active:bg-[color:var(--component-button-primary-active-bg)] disabled:border-transparent disabled:bg-[color:var(--component-button-primary-disabled-bg)] disabled:text-[color:var(--component-button-primary-disabled-text)] data-[disabled]:border-transparent data-[disabled]:bg-[color:var(--component-button-primary-disabled-bg)] data-[disabled]:text-[color:var(--component-button-primary-disabled-text)]',
        destructive:
          'bg-[color:var(--component-button-destructive-bg)] text-[color:var(--component-button-destructive-text)] shadow-sm hover:bg-[color:var(--component-button-destructive-hover-bg)] active:bg-[color:var(--component-button-destructive-active-bg)] disabled:border-transparent disabled:bg-[color:var(--component-button-destructive-disabled-bg)] disabled:text-[color:var(--component-button-destructive-disabled-text)] data-[disabled]:border-transparent data-[disabled]:bg-[color:var(--component-button-destructive-disabled-bg)] data-[disabled]:text-[color:var(--component-button-destructive-disabled-text)]',
        outline:
          'border-[color:var(--component-button-outline-border)] bg-[color:var(--component-button-outline-bg)] text-[color:var(--component-button-outline-text)] hover:bg-[color:var(--component-button-outline-hover-bg)] active:bg-[color:var(--component-button-outline-active-bg)] disabled:border-[color:var(--component-button-outline-disabled-border)] disabled:bg-[color:var(--component-button-outline-disabled-bg)] disabled:text-[color:var(--component-button-outline-disabled-text)] data-[disabled]:border-[color:var(--component-button-outline-disabled-border)] data-[disabled]:bg-[color:var(--component-button-outline-disabled-bg)] data-[disabled]:text-[color:var(--component-button-outline-disabled-text)]',
        secondary:
          'bg-[color:var(--component-button-secondary-bg)] text-[color:var(--component-button-secondary-text)] hover:bg-[color:var(--component-button-secondary-hover-bg)] active:bg-[color:var(--component-button-secondary-active-bg)] disabled:bg-[color:var(--component-button-secondary-disabled-bg)] disabled:text-[color:var(--component-button-secondary-disabled-text)] data-[disabled]:bg-[color:var(--component-button-secondary-disabled-bg)] data-[disabled]:text-[color:var(--component-button-secondary-disabled-text)]',
        ghost:
          'text-[color:var(--component-button-ghost-text)] hover:bg-[color:var(--component-button-ghost-hover-bg)] active:bg-[color:var(--component-button-ghost-active-bg)] disabled:text-[color:var(--component-button-ghost-disabled-text)] data-[disabled]:text-[color:var(--component-button-ghost-disabled-text)]',
        link: 'h-auto rounded-none border-transparent px-0 text-[color:var(--component-button-link-text)] underline-offset-4 hover:text-[color:var(--component-button-link-hover-text)] hover:underline active:text-[color:var(--component-button-link-hover-text)] disabled:text-[color:var(--component-button-link-disabled-text)] data-[disabled]:text-[color:var(--component-button-link-disabled-text)]',
      },
      size: {
        default:
          'h-[var(--component-button-height-default)] min-w-[var(--component-button-height-default)] rounded-[var(--component-button-radius-default)] px-[var(--component-button-padding-x-default)]',
        sm: 'h-[var(--component-button-height-sm)] min-w-[var(--component-button-height-sm)] rounded-[var(--component-button-radius-sm)] px-[var(--component-button-padding-x-sm)] text-[length:var(--component-button-font-size-sm)]',
        lg: 'h-[var(--component-button-height-lg)] min-w-[var(--component-button-height-lg)] rounded-[var(--component-button-radius-lg)] px-[var(--component-button-padding-x-lg)]',
        icon: 'size-[var(--component-button-icon-only-size)] rounded-[var(--component-button-radius-icon)] p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    /** 是否将样式和行为透传给子元素。 */
    asChild?: boolean
    /** 是否展示加载态并禁用交互。 */
    loading?: boolean
    /** 加载态覆盖显示的文案。 */
    loadingText?: string
    /** 按钮文字左侧展示的图标。 */
    leadingIcon?: React.ReactNode
    /** 按钮文字右侧展示的图标。 */
    trailingIcon?: React.ReactNode
  }

/** 用于触发主要、次要、危险或图标操作的按钮组件。 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      disabled,
      loading = false,
      loadingText,
      leadingIcon,
      trailingIcon,
      type,
      variant,
      size,
      asChild = false,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : 'button'
    const isDisabled = disabled || loading
    const hasLoadingOverlay = loading && Boolean(loadingText)

    if (asChild) {
      return (
        <Slot
          aria-busy={loading || undefined}
          aria-disabled={isDisabled || undefined}
          className={cn(buttonVariants({ variant, size, className }))}
          data-disabled={isDisabled ? '' : undefined}
          ref={ref}
          {...props}
        >
          {children}
        </Slot>
      )
    }

    const content = (
      <span
        className={cn(
          'inline-flex items-center justify-center gap-2',
          hasLoadingOverlay && 'invisible',
        )}
      >
        {loading ? (
          <Loader2
            aria-hidden="true"
            className="size-[var(--component-button-spinner-size)] animate-spin"
          />
        ) : (
          leadingIcon
        )}
        {children ? <span>{children}</span> : null}
        {!loading ? trailingIcon : null}
      </span>
    )

    return (
      <Comp
        aria-busy={loading || undefined}
        className={cn(buttonVariants({ variant, size, className }))}
        data-disabled={isDisabled ? '' : undefined}
        ref={ref}
        disabled={isDisabled}
        type={type ?? 'button'}
        {...props}
      >
        {content}
        {hasLoadingOverlay ? (
          <span className="absolute inset-0 inline-flex items-center justify-center gap-2">
            <Loader2
              aria-hidden="true"
              className="size-[var(--component-button-spinner-size)] animate-spin"
            />
            <span>{loadingText}</span>
          </span>
        ) : null}
      </Comp>
    )
  },
)
Button.displayName = 'Button'

export { Button, buttonVariants }
export type { ButtonProps }
