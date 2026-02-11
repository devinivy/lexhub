import NamespaceTabs from '@/components/NamespaceTabs'
import Search from '@/components/Search'
import { PageHeader } from '@/components/shell/PageHeader'
import { getCachedRootNamespaces } from '@/db/queries'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const [featured, recent] = await Promise.all([
    getCachedRootNamespaces('featured'),
    getCachedRootNamespaces('recentlyUpdated', 20),
  ])

  return (
    <>
      <PageHeader
        title="Lexicon Reference"
        description="Search for Lexicons published by builders across the network."
      />

      <div className="w-full max-w-3xl mx-auto px-4 pt-12 mb-8">
        <Search alwaysActive autoFocus />
      </div>

      <div className="w-full max-w-2xl mx-auto px-4 pb-8">
        <NamespaceTabs featured={featured} recent={recent} />
      </div>
    </>
  )
}
