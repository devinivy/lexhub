'use client'

import { useState, useEffect } from 'react'
import { useDetailsGroup } from './DetailsGroupContext'
import ChevronIcon from '@/components/icons/ChevronIcon'
import clsx from '@/util/clsx'

interface DetailsGroupControlsProps {
  className?: string
}

export function DetailsGroupControls({ className }: DetailsGroupControlsProps) {
  const { expandAll, collapseAll, areAllExpanded } = useDetailsGroup()
  const [expanded, setExpanded] = useState(true)

  // Check initial state on mount
  useEffect(() => {
    setExpanded(areAllExpanded())
  }, [areAllExpanded])

  const toggle = () => {
    if (expanded) {
      collapseAll()
    } else {
      expandAll()
    }
    setExpanded(!expanded)
  }

  return (
    <button
      className={clsx(
        'inline-flex items-center gap-4 p-0 bg-transparent border-none font-[inherit] text-base font-medium text-[var(--color-text-secondary)] cursor-pointer transition-colors duration-200 hover:text-[var(--color-text-primary)]',
        className,
      )}
      onClick={toggle}
      aria-expanded={expanded}
    >
      {expanded ? 'Collapse All' : 'Expand All'}
      <ChevronIcon
        size={20}
        className={clsx(
          'transition-transform duration-200',
          expanded ? 'rotate-0' : '-rotate-90',
        )}
        aria-hidden="true"
      />
    </button>
  )
}
