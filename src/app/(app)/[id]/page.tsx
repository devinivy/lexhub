import { notFound } from 'next/navigation'
import { getPageData } from './data'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { LexiconPage } from '@/components/LexiconPage'
import { NamespacePage } from '@/components/NamespacePage'
import { NamespaceTree } from '@/components/NamespaceTree'
import { PageHeader } from '@/components/shell/PageHeader'
import { VersionDropdown } from '@/components/VersionDropdown'

interface PageProps {
  params: Promise<{ id: string }>
  searchParams: Promise<{ cid?: string }>
}

export default async function Page({ params, searchParams }: PageProps) {
  const { id } = await params
  const { cid } = await searchParams
  const data = await getPageData(id, cid)

  if (!data) {
    notFound()
  }

  const path = data.type === 'lexicon' ? data.lexicon.id : data.prefix

  return (
    <>
      <PageHeader title={path} description={<Breadcrumbs path={path} />} />
      <div className="flex max-w-2xl items-start lg:max-w-5xl">
        {data.type === 'lexicon' ? (
          <LexiconPage
            lexicon={data.lexicon}
            currentCid={data.currentCid}
            versions={data.versions}
          />
        ) : (
          <NamespacePage prefix={data.prefix} children={data.children} />
        )}
        <div className="sticky top-[4.5rem] hidden xl:block xl:w-64 xl:shrink-0 xl:pl-5 xl:pr-4 xl:pt-16">
          {/* <VersionDropdown
            nsid={data.type === 'lexicon' ? data.lexicon.id : ''}
            currentCid={data.type === 'lexicon' ? data.currentCid : ''}
            versions={data.type === 'lexicon' ? data.versions : []}
          /> */}
          <NamespaceTree {...data.treeData} />
        </div>
      </div>
    </>
  )
}
