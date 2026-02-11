import { Card, CardBody } from '@/components/Card'
import Link from '@/components/Link'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/Table'

import type { RootNamespace } from '@/db/queries'
import clsx from '@/util/clsx'

export interface NamespaceTabsProps {
  featured: RootNamespace[]
  recent: RootNamespace[]
  className?: string
}

export default function NamespaceTabs(props: NamespaceTabsProps) {
  const { featured, recent, className } = props

  // Combine featured and recent, deduplicating by prefix
  const seen = new Set(featured.map((ns) => ns.prefix))
  const combined = [
    ...featured,
    ...recent.filter((ns) => !seen.has(ns.prefix)),
  ]

  return (
    <Card height="full" className={clsx('min-w-fit md:min-w-96', className)}>
      <CardBody>
        <h4 className="text-xs font-medium uppercase tracking-wider text-[var(--color-text-tertiary)] mb-3">Featured &amp; Recently Updated</h4>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Namespace</TableHead>
              <TableHead># of Lexicons</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>{combined.slice(0, 10).map(NamespaceTableRow)}</TableBody>
        </Table>
      </CardBody>
    </Card>
  )
}

function NamespaceTableRow(namespace: RootNamespace) {
  return (
    <TableRow key={namespace.prefix}>
      <TableCell>
        <Link variant="primary" href={`/${namespace.prefix}`}>
          {namespace.prefix}
        </Link>
      </TableCell>
      <TableCell>{namespace.lexiconCount.toLocaleString()}</TableCell>
    </TableRow>
  )
}
