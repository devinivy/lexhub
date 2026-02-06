import { DotPatternBackground } from './DotPattern'

export function PageHeader({
  title,
  description,
  children,
}: {
  title: string
  description?: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <div className="relative">
      <DotPatternBackground />
      <div className="relative z-10 px-4 pb-12 pt-12 md:px-16 md:pb-16 md:pt-24">
        <h1 className="m-0 font-mono text-4xl font-medium md:text-5xl">
          {title}
        </h1>
        {(description || children) && (
          <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-center">
            {description && <div className="text-lg text-zinc-600 dark:text-zinc-400">{description}</div>}
            {children}
          </div>
        )}
      </div>
    </div>
  )
}
