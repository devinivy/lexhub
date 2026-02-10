import Link from '@/components/Link'
import CubeIcon from '@/components/icons/CubeIcon'
import { Readme } from '@/components/Readme'
import styles from './NamespacePage.module.css'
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
        <div className={styles.grid}>
          {children.map((child) => (
            <Link
              key={child.segment}
              href={`/${child.fullPath}`}
              variant="default"
              className={styles.gridItem}
            >
              <div className={styles.itemLeft}>
                <Icon isLexicon={child.isLexicon} />
                <span className={styles.itemName}>{child.segment}</span>
              </div>
              <span className={styles.itemType}>
                {child.isLexicon ? 'LEXICON' : 'NAMESPACE'}
              </span>
            </Link>
          ))}
        </div>

        <Readme type="namespace" nsid={prefix} className={styles.readme} />
      </div>
    </article>
  )
}

function Icon({ isLexicon }: { isLexicon: boolean }) {
  const Comp = isLexicon ? CubeIcon : GridIcon
  return <Comp size={16} className={styles.itemIcon} />
}
