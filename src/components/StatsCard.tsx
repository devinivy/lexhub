import { Card, CardBody, CardHeader, CardTitle, CardProps } from '@/components/Card'
import type { Stats } from '@/db/queries'

interface StatsCardProps extends CardProps {
  stats: Stats
}

export default function StatsCard({ stats, ...props }: StatsCardProps) {
  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>Platform Stats</CardTitle>
      </CardHeader>
      <CardBody>
        <div className="grid grid-cols-1 gap-4 mb-6 sm:grid-cols-3">
          <div className="flex flex-col p-4 bg-[var(--color-background-muted)] rounded-md text-center">
            <span className="text-xl font-semibold text-[var(--color-text-primary)] leading-none mb-2 sm:text-2xl">
              {stats.totalLexicons.toLocaleString()}
            </span>
            <span className="text-xs font-medium uppercase tracking-wider text-[var(--color-text-secondary)]">Total Lexicons</span>
            <span className="text-xs text-[var(--color-text-secondary)] mt-1">
              {stats.validLexicons.toLocaleString()} valid /{' '}
              {stats.invalidLexicons.toLocaleString()} invalid
            </span>
          </div>
          <div className="flex flex-col p-4 bg-[var(--color-background-muted)] rounded-md text-center">
            <span className="text-xl font-semibold text-[var(--color-text-primary)] leading-none mb-2 sm:text-2xl">
              {stats.uniqueNsids.toLocaleString()}
            </span>
            <span className="text-xs font-medium uppercase tracking-wider text-[var(--color-text-secondary)]">Unique NSIDs</span>
          </div>
          <div className="flex flex-col p-4 bg-[var(--color-background-muted)] rounded-md text-center">
            <span className="text-xl font-semibold text-[var(--color-text-primary)] leading-none mb-2 sm:text-2xl">
              {stats.uniqueRepositories.toLocaleString()}
            </span>
            <span className="text-xs font-medium uppercase tracking-wider text-[var(--color-text-secondary)]">Repositories</span>
          </div>
        </div>
        <div className="border-t border-[var(--color-border)] pt-4">
          <h4 className="text-xs font-medium uppercase tracking-wider text-[var(--color-text-tertiary)] mb-3">Recent Activity</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex justify-between items-center p-3 bg-[var(--color-background-muted)] rounded-md">
              <span className="text-sm text-[var(--color-text-secondary)]">Last 24h</span>
              <span className="text-sm font-semibold text-[var(--color-success)]">
                +{stats.recentActivity.last24h.total.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between items-center p-3 bg-[var(--color-background-muted)] rounded-md">
              <span className="text-sm text-[var(--color-text-secondary)]">Last 7d</span>
              <span className="text-sm font-semibold text-[var(--color-success)]">
                +{stats.recentActivity.last7d.total.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </CardBody>
    </Card>
  )
}
