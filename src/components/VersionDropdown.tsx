import { formatDistanceToNow, format } from 'date-fns'
import type { LexiconVersion } from '@/db/queries'
import ChevronIcon from '@/components/icons/ChevronIcon'
import clsx from '@/util/clsx'

export interface VersionDropdownProps {
  nsid: string
  currentCid: string
  versions: LexiconVersion[]
}

export function VersionDropdown({
  nsid,
  currentCid,
  versions,
}: VersionDropdownProps) {
  const currentVersion = versions.find((v) => v.cid === currentCid)
  const isLatest = versions[0]?.cid === currentCid

  return (
    <details className="relative grow lg:grow-0">
      <summary className="flex items-center justify-between gap-2 py-2 px-4 border border-[var(--color-border)] rounded-sm text-sm text-[var(--color-text-secondary)] cursor-pointer bg-[var(--color-background)] list-none [&::-webkit-details-marker]:hidden hover:bg-[var(--color-background-subtle)]">
        <span className="flex items-center gap-2 min-w-0 overflow-hidden">
          <span className="font-mono text-xs text-[var(--color-text-primary)] overflow-hidden text-ellipsis whitespace-nowrap">{formatCid(currentCid)}</span>
          {currentVersion && (
            <span
              className="text-[var(--color-text-tertiary)] whitespace-nowrap"
              title={formatAbsoluteDate(currentVersion.ingestedAt)}
            >
              {formatRelativeTime(currentVersion.ingestedAt)}
            </span>
          )}
        </span>
        <ChevronIcon size={16} className="text-[var(--color-text-tertiary)] shrink-0 transition-transform duration-200 -rotate-90 [[open]>&]:rotate-0" />
      </summary>
      <div className="absolute top-full left-0 right-0 mt-1 bg-[var(--color-background)] border border-[var(--color-border)] rounded-sm shadow-md z-5 max-h-[40rem] overflow-y-auto md:left-auto md:min-w-full md:w-max md:max-w-[36rem]">
        {versions.map((version, index) => {
          const isCurrent = version.cid === currentCid
          const isLatestVersion = index === 0

          return (
            <a
              key={version.cid}
              href={`/${nsid}?cid=${version.cid}`}
              className={clsx(
                'flex flex-col gap-1 p-3 no-underline text-[var(--color-text-primary)] text-sm hover:bg-[var(--color-background-subtle)] [&+&]:border-t [&+&]:border-[var(--color-border)]',
                isCurrent && 'bg-[var(--color-background-accent)]',
              )}
            >
              <div className="flex items-center justify-between gap-x-2 flex-wrap gap-y-1 mb-1">
                <time
                  className="text-[var(--color-text-secondary)] font-medium"
                  dateTime={version.ingestedAt.toISOString()}
                  title={version.ingestedAt.toISOString()}
                >
                  <span>{formatRelativeTime(version.ingestedAt)}</span>
                  <span>&nbsp; - &nbsp;</span>
                  <span>{formatAbsoluteDate(version.ingestedAt)}</span>
                </time>
                {isLatestVersion && (
                  <span className="px-2 bg-[var(--color-primary)] text-[var(--color-background)] rounded-sm font-sans text-sm font-medium">latest</span>
                )}
              </div>
              <div className="flex items-baseline gap-2 font-mono text-xs">
                <span className="text-[var(--color-text-tertiary)] shrink-0 min-w-8">cid</span>
                <span className="text-[var(--color-text-secondary)] break-all">{version.cid}</span>
              </div>
              <div className="flex items-baseline gap-2 font-mono text-xs">
                <span className="text-[var(--color-text-tertiary)] shrink-0 min-w-8">did</span>
                <span className="text-[var(--color-text-secondary)] break-all">{version.repoDid}</span>
              </div>
              <div className="flex items-baseline gap-2 font-mono text-xs">
                <span className="text-[var(--color-text-tertiary)] shrink-0 min-w-8">rev</span>
                <span className="text-[var(--color-text-secondary)] break-all">{version.repoRev}</span>
              </div>
            </a>
          )
        })}
      </div>
    </details>
  )
}

/**
 * Formats a CID for display: first 5 chars + ... + last 10 chars
 * e.g., "bafyreib..." -> "bafyr...eib123"
 */
function formatCid(cid: string): string {
  if (cid.length <= 18) return cid
  return `${cid.slice(0, 5)}...${cid.slice(-10)}`
}

/**
 * Formats a date as relative time
 * e.g., "2 days ago", "about 1 month ago"
 */
function formatRelativeTime(date: Date): string {
  return formatDistanceToNow(date, { addSuffix: true })
}

/**
 * Formats a date as absolute
 * e.g., "Jan 8, 2026"
 */
function formatAbsoluteDate(date: Date): string {
  return format(date, 'PPpp')
}
