import type { AnchorHTMLAttributes, ReactNode } from 'react'
import NextLink from 'next/link'
import clsx from '@/util/clsx'

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  variant?: 'default' | 'primary' | 'subtle' | 'muted'
  children: ReactNode
  external?: boolean
}

const variantClasses = {
  default: 'text-[var(--color-text-primary)]',
  primary: 'text-[var(--color-primary)]',
  subtle: 'text-[var(--color-text-secondary)]',
  muted: 'text-[var(--color-text-tertiary)]',
}

export default function Link(props: LinkProps) {
  const {
    href,
    variant = 'default',
    className = '',
    children,
    external = false,
    ...restProps
  } = props

  const classes = clsx(
    'transition-all duration-200 outline-none no-underline hover:underline',
    variantClasses[variant],
    className,
  )

  const externalProps = external
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {}

  return (
    <NextLink href={href} className={classes} {...externalProps} {...restProps}>
      {children}
    </NextLink>
  )
}
