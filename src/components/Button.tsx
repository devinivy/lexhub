import type { ButtonHTMLAttributes, ReactNode } from 'react'
import clsx from '@/util/clsx'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
}

const variantClasses = {
  primary:
    'bg-[var(--color-primary)] text-[var(--color-text-inverse)] hover:brightness-90 focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2 focus:ring-offset-[var(--color-background)]',
  secondary:
    'bg-[var(--color-text-muted)] text-[var(--color-text-inverse)] hover:brightness-90 focus:ring-2 focus:ring-[var(--color-text-muted)] focus:ring-offset-2 focus:ring-offset-[var(--color-background)]',
  outline:
    'border-2 border-[var(--color-border)] bg-transparent text-[var(--color-text-hover)] hover:bg-[var(--color-background-subtle)] focus:ring-2 focus:ring-[var(--color-text-muted)] focus:ring-offset-2 focus:ring-offset-[var(--color-background)]',
  ghost:
    'bg-transparent text-[var(--color-text-hover)] hover:bg-[var(--color-background-muted)] focus:ring-2 focus:ring-[var(--color-text-muted)] focus:ring-offset-2 focus:ring-offset-[var(--color-background)]',
}

const sizeClasses = {
  sm: 'py-1 px-3 text-sm',
  md: 'py-2 px-4 text-base',
  lg: 'py-3 px-6 text-lg',
}

export default function LexButton(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    className = '',
    children,
    ...restProps
  } = props

  const classes = clsx(
    'inline-flex items-center justify-center font-medium rounded-md transition-all duration-200 cursor-pointer border-none outline-none disabled:opacity-50 disabled:pointer-events-none',
    variantClasses[variant],
    sizeClasses[size],
    className,
  )

  return (
    <button className={classes} {...restProps}>
      {children}
    </button>
  )
}
