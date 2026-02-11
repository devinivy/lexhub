import Link from '@/components/Link'

export interface BreadcrumbsProps {
  /** The full NSID or namespace prefix (e.g., "app.bsky.actor.profile") */
  path: string
  className?: string
}

export function Breadcrumbs({ path, className }: BreadcrumbsProps) {
  const segments = path.split('.')

  // Build cumulative paths for each segment, keeping first two together as namespace
  // e.g., "app.bsky.actor.profile" -> ["app.bsky", "app.bsky.actor", "app.bsky.actor.profile"]
  // A TLD alone (e.g., "app") is not a valid namespace in ATProto
  const crumbs = segments.slice(1).map((segment, index) => ({
    // index 0 = second segment, so we show "tld.segment" for first crumb
    label: index === 0 ? `${segments[0]}.${segment}` : segment,
    path: segments.slice(0, index + 2).join('.'),
    isLast: index === segments.length - 2,
  }))

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-1 list-none p-0 m-0">
        {crumbs.map(({ label, path, isLast }) => (
          <li key={path} className="flex items-center gap-1">
            {isLast ? (
              <span className="text-[length:inherit] font-medium text-[var(--color-text-primary)]" aria-current="page">
                {label}
              </span>
            ) : (
              <>
                <Link href={`/${path}`} variant="muted" className="text-[length:inherit] text-inherit hover:text-[var(--color-text-primary)]">
                  {label}
                </Link>
                <span className="text-inherit text-[length:inherit]" aria-hidden="true">
                  ›
                </span>
              </>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
