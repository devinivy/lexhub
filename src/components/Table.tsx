import type {
  TableHTMLAttributes,
  HTMLAttributes,
  ThHTMLAttributes,
  TdHTMLAttributes,
  ReactNode,
} from 'react'
import clsx from '@/util/clsx'

export interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
  children: ReactNode
}

export function Table(props: TableProps) {
  const { className = '', children, ...restProps } = props

  return (
    <div className="w-full min-w-0 overflow-x-auto">
      <table className={clsx('w-full border-separate border-spacing-0 text-sm', className)} {...restProps}>
        {children}
      </table>
    </div>
  )
}

export function TableHeader(props: HTMLAttributes<HTMLTableSectionElement>) {
  const { className = '', children, ...restProps } = props

  return (
    <thead className={clsx('bg-[var(--color-background-muted)]', className)} {...restProps}>
      {children}
    </thead>
  )
}

export function TableBody(props: HTMLAttributes<HTMLTableSectionElement>) {
  const { className = '', children, ...restProps } = props

  return (
    <tbody className={clsx('bg-[var(--color-background)] [&_tr:hover]:bg-[var(--color-background-subtle)] [&_tr:last-child_td]:border-b-0', className)} {...restProps}>
      {children}
    </tbody>
  )
}

export function TableRow(props: HTMLAttributes<HTMLTableRowElement>) {
  const { className = '', children, ...restProps } = props

  return (
    <tr className={clsx('transition-colors duration-200', className)} {...restProps}>
      {children}
    </tr>
  )
}

export function TableHead(props: ThHTMLAttributes<HTMLTableCellElement>) {
  const { className = '', children, ...restProps } = props

  return (
    <th className={clsx('px-3 py-2 text-xs font-medium text-[var(--color-text-secondary)] text-left first:rounded-l last:rounded-r last:text-right', className)} {...restProps}>
      {children}
    </th>
  )
}

export function TableCell(props: TdHTMLAttributes<HTMLTableCellElement>) {
  const { className = '', children, ...restProps } = props

  return (
    <td className={clsx('p-3 text-sm text-[var(--color-text-primary)] align-middle border-b border-[var(--color-border)] last:text-right', className)} {...restProps}>
      {children}
    </td>
  )
}
