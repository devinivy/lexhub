import { codeToHtml } from 'shiki'
import {
  DetailsGroupControls,
  DetailsGroupProvider,
} from '@/components/DetailsGroup'
import { Readme } from '@/components/Readme'
import { SchemaDefinition } from '@/components/SchemaDefinition'
import { compareDefNames } from '@/util/sort'
import type { LexiconDoc } from '@atproto/lexicon'
import type { LexiconVersion } from '@/db/queries'
import styles from './LexiconPage.module.css'

export interface LexiconPageProps {
  lexicon: LexiconDoc
  currentCid: string
  versions: LexiconVersion[]
}

export async function LexiconPage({
  lexicon,
  currentCid,
  versions,
}: LexiconPageProps) {
  const defs = Object.entries(lexicon.defs ?? {}).sort(([a], [b]) =>
    compareDefNames(a, b),
  )

  const highlightedDefs = await Promise.all(
    defs.map(async ([name, def]) => {
      const json = JSON.stringify(def, null, 2)
      const highlighted = await codeToHtml(json, {
        lang: 'json',
        theme: 'github-light',
      })
      return { name, def, highlightedJson: highlighted }
    }),
  )

  return (
    <article className="flex min-w-0 flex-1 flex-col pb-24 pt-8 md:pt-16">
      <div className="flex-auto px-4 md:px-16 [html_:where(&>*)]:max-w-2xl [html_:where(&>*)]:lg:max-w-3xl">
        <Readme type="lexicon" nsid={lexicon.id} className={styles.readme} />
        <DetailsGroupProvider>
          <div className={styles.defListHeader}>
            <span className={styles.defCount}>
              {defs.length} definition{defs.length !== 1 ? 's' : ''}
            </span>
            <DetailsGroupControls />
          </div>
          <ul className={styles.defList}>
            {highlightedDefs.map(({ name, def, highlightedJson }) => (
              <li className={styles.defItem} id={name} key={name}>
                <SchemaDefinition
                  name={name}
                  def={def}
                  highlightedJson={highlightedJson}
                />
              </li>
            ))}
          </ul>
        </DetailsGroupProvider>
      </div>
    </article>
  )
}
