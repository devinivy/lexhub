import Link from '@/components/Link'
import CubeIcon from '@/components/icons/CubeIcon'
import { Readme } from '@/components/Readme'
import GridIcon from './icons/GridIcon'

export interface NamespacePageProps {
  prefix: string
  children: Array<{
    segment: string
    fullPath: string
    isLexicon: boolean
    lexiconCount: number
    description: string | null
  }>
}

export function NamespacePage({ prefix, children }: NamespacePageProps) {
  return (
    <article className="flex min-w-0 flex-1 flex-col pb-24 pt-8 md:pt-16">
      <div className="flex-auto px-4 md:px-16 [html_:where(&>*)]:max-w-2xl [html_:where(&>*)]:lg:max-w-3xl">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-4">
          {children.map((child) => (
            <Link
              key={child.segment}
              href={`/${child.fullPath}`}
              variant="default"
              className="flex justify-between items-center gap-4 px-4 py-3 border border-[var(--color-border)] rounded-md bg-[var(--color-background)] transition-all duration-200 hover:bg-[var(--color-background-subtle)] hover:shadow-sm"
            >
              <div className="flex items-center gap-2 min-w-0 overflow-hidden">
                <Icon isLexicon={child.isLexicon} />
                <span className="text-sm font-medium text-[var(--color-text-primary)] overflow-hidden text-ellipsis whitespace-nowrap">{child.segment}</span>
              </div>
              <span className="text-xs text-[var(--color-text-muted)] uppercase tracking-wider">
                {child.isLexicon ? 'LEXICON' : 'NAMESPACE'}
              </span>
            </Link>
          ))}
        </div>

        <Readme type="namespace" nsid={prefix} className="mt-8 pt-8 border-t border-[var(--color-border)]" />
      </div>
    </article>
  )
}

function Icon({ isLexicon }: { isLexicon: boolean }) {
  const Comp = isLexicon ? CubeIcon : GridIcon
  return <Comp size={16} className="shrink-0" />
}
