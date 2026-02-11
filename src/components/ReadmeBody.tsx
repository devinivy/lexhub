'use client'

import { useState } from 'react'

export interface ReadmeBodyProps {
  type: 'namespace' | 'lexicon'
  html: string
}

export function ReadmeBody({ type, html }: ReadmeBodyProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const isTruncatable = type === 'lexicon'

  if (!isTruncatable || isExpanded) {
    return (
      <div className="relative">
        <article
          className="readme-content"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    )
  }

  return (
    <div className="relative">
      <div className="line-clamp-4">
        <article
          className="readme-content"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
      <button
        className="block w-full mt-2 p-0 bg-transparent border-none text-[var(--color-primary)] text-sm font-[inherit] font-medium text-center underline cursor-pointer hover:brightness-90"
        onClick={() => setIsExpanded(true)}
        type="button"
      >
        See more
      </button>
    </div>
  )
}
