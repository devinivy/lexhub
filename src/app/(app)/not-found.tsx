import Link from 'next/link'
import { PageHeader } from '@/components/shell/PageHeader'

export default function NotFound() {
  return (
    <>
      <PageHeader
        title="Not Found"
        description="The lexicon or namespace you're looking for doesn't exist."
      />
      <div className="px-4 pt-12 pb-16 md:px-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md bg-zinc-900 px-3 py-1 text-sm font-semibold leading-5 text-white hover:bg-zinc-700 dark:bg-blue-400/10 dark:text-blue-400 dark:ring-1 dark:ring-inset dark:ring-blue-400/20 dark:hover:text-blue-300 dark:hover:ring-blue-300"
        >
          Back to Lexicon Search
        </Link>
      </div>
    </>
  )
}
