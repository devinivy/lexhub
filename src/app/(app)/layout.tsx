import { Header } from '@/components/shell/Header'
import { Footer } from '@/components/shell/Footer'

export default function AppLayout({
  children,
  sidebar,
}: {
  children: React.ReactNode
  sidebar: React.ReactNode
}) {
  return (
    <div className="h-full lg:ml-72">
      <header className="contents lg:pointer-events-none lg:fixed lg:inset-0 lg:top-14 lg:z-40 lg:flex">
        <div className="contents lg:pointer-events-auto lg:block lg:w-72 lg:overflow-y-auto lg:border-r lg:border-zinc-900/10 lg:dark:border-white/10 lg:px-5 lg:pb-8 lg:pt-4">
          <Header sidebar={sidebar} />
          {sidebar}
        </div>
      </header>
      <div className="relative flex h-full flex-col pt-14">
        <main className="flex-auto">{children}</main>
        <Footer />
      </div>
    </div>
  )
}
