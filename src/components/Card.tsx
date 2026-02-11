import type { HTMLAttributes, ReactNode } from 'react'
import clsx from '@/util/clsx'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  width?: 'auto' | 'full'
  height?: 'auto' | 'full'
  children?: ReactNode
}

const widthClasses = {
  auto: 'w-auto',
  full: 'w-full',
}

const heightClasses = {
  auto: 'h-auto',
  full: 'h-full',
}

export function Card(props: CardProps) {
  const {
    width = 'auto',
    height = 'auto',
    className = '',
    children,
    ...restProps
  } = props

  const classes = clsx(
    'bg-[var(--color-background)] rounded-lg',
    widthClasses[width],
    heightClasses[height],
    className,
  )

  return (
    <div className={classes} {...restProps}>
      {children}
    </div>
  )
}

export function CardHeader(props: HTMLAttributes<HTMLDivElement>) {
  const { className = '', children, ...restProps } = props

  return (
    <div className={clsx('p-4 pb-0 xl:p-6 xl:pb-0', className)} {...restProps}>
      {children}
    </div>
  )
}

export function CardBody(props: HTMLAttributes<HTMLDivElement>) {
  const { className = '', children, ...restProps } = props

  return (
    <div className={clsx('p-4 xl:p-6', className)} {...restProps}>
      {children}
    </div>
  )
}

export function CardFooter(props: HTMLAttributes<HTMLDivElement>) {
  const { className = '', children, ...restProps } = props

  return (
    <div className={clsx('p-4 border-t border-[var(--color-border)] md:p-6', className)} {...restProps}>
      {children}
    </div>
  )
}

export function CardTitle(props: HTMLAttributes<HTMLHeadingElement>) {
  const { className = '', children, ...restProps } = props

  return (
    <h3 className={clsx('text-lg font-semibold text-[var(--color-text-primary)]', className)} {...restProps}>
      {children}
    </h3>
  )
}
