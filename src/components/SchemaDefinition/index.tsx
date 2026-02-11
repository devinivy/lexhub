'use client'

import { useHash } from '@/util/useHash'
import type { LexUserType } from '@atproto/lexicon'
import { useEffect, useState } from 'react'
import { useDetailsRef } from '@/components/DetailsGroup'
import ChevronIcon from '@/components/icons/ChevronIcon'
import clsx from '@/util/clsx'

import { ObjectTypeView } from './views/ObjectTypeView'
import {
  QueryTypeView,
  ProcedureTypeView,
  SubscriptionTypeView,
} from './views/ApiTypeViews'
import { PermissionSetTypeView } from './views/PermissionSetTypeView'
import { ScalarTypeView } from './views/ScalarTypeView'
import { TokenTypeView } from './views/TokenTypeView'
import type { TypeCategory } from './utils/types'

export interface SchemaDefinitionProps {
  name: string
  def: LexUserType
  highlightedJson: string
}

export function SchemaDefinition({
  name,
  def,
  highlightedJson,
}: SchemaDefinitionProps) {
  const [activeTab, setActiveTab] = useState<'fields' | 'json'>('fields')
  const detailsRef = useDetailsRef()
  const hash = useHash()
  const category = getTypeCategory(def)
  const fieldsTabLabel =
    category === 'scalar' || category === 'token'
      ? 'TYPE INFO'
      : category === 'permission-set'
        ? 'PERMISSIONS'
        : 'DATA FIELDS'

  useEffect(() => {
    if (hash === name && detailsRef.current) {
      detailsRef.current.open = true
      setTimeout(() => {
        detailsRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      }, 0)
    }
  }, [hash, name])

  return (
    <details ref={detailsRef} className="transition-colors duration-200" open>
      <summary className="p-4 flex items-center justify-between w-full cursor-pointer list-none font-[inherit] transition-all duration-200 hover:bg-[var(--color-background-subtle)] [&::-webkit-details-marker]:hidden">
        <span className="text-base font-medium text-[var(--color-text-primary)] transition-colors duration-200">{name}</span>
        <div className="flex items-center gap-4">
          <span className="text-[var(--color-text-tertiary)] font-medium uppercase tracking-wider select-none transition-colors duration-200">{def.type.toUpperCase()}</span>
          <ChevronIcon size={20} className="text-[var(--color-text-tertiary)] transition-transform duration-200 -rotate-90 shrink-0 [[open]>&]:rotate-0" />
        </div>
      </summary>
      <div className="px-4">
        {def.description && (
          <div className="mb-4">
            <p className="m-0 text-sm text-[var(--color-text-secondary)]">{def.description}</p>
          </div>
        )}
        <div className="flex gap-1 border-b border-[var(--color-border)]">
          <button
            className={clsx(
              'py-2 mr-8 font-mono text-sm font-medium text-[var(--color-text-tertiary)] uppercase bg-transparent border-none cursor-pointer relative transition-colors duration-200 hover:text-[var(--color-text-secondary)]',
              activeTab === 'fields' && "text-[var(--color-text-secondary)] after:content-[''] after:absolute after:bottom-[-1px] after:left-0 after:right-0 after:h-[3px] after:bg-[var(--color-text-secondary)]",
            )}
            onClick={() => setActiveTab('fields')}
          >
            {fieldsTabLabel}
          </button>
          <button
            className={clsx(
              'py-2 mr-8 font-mono text-sm font-medium text-[var(--color-text-tertiary)] uppercase bg-transparent border-none cursor-pointer relative transition-colors duration-200 hover:text-[var(--color-text-secondary)]',
              activeTab === 'json' && "text-[var(--color-text-secondary)] after:content-[''] after:absolute after:bottom-[-1px] after:left-0 after:right-0 after:h-[3px] after:bg-[var(--color-text-secondary)]",
            )}
            onClick={() => setActiveTab('json')}
          >
            JSON
          </button>
        </div>
        {activeTab === 'fields' ? (
          <NiceView def={def} />
        ) : (
          <JsonView highlightedJson={highlightedJson} />
        )}
      </div>
    </details>
  )
}

function JsonView({ highlightedJson }: { highlightedJson: string }) {
  return (
    <div
      className="schema-block mt-4 overflow-x-auto"
      dangerouslySetInnerHTML={{ __html: highlightedJson }}
    />
  )
}

function NiceView({ def }: { def: LexUserType }) {
  switch (def.type) {
    case 'object':
    case 'record':
      return <ObjectTypeView def={def} />
    case 'query':
      return <QueryTypeView def={def} />
    case 'procedure':
      return <ProcedureTypeView def={def} />
    case 'subscription':
      return <SubscriptionTypeView def={def} />
    case 'permission-set':
      return <PermissionSetTypeView def={def} />
    case 'string':
    case 'integer':
    case 'boolean':
    case 'bytes':
    case 'blob':
    case 'cid-link':
    case 'unknown':
    case 'array':
      return <ScalarTypeView def={def} />
    case 'token':
      return <TokenTypeView />
  }
}

function getTypeCategory(def: LexUserType): TypeCategory {
  switch (def.type) {
    case 'object':
    case 'record':
      return 'object'
    case 'query':
      return 'query'
    case 'procedure':
      return 'procedure'
    case 'subscription':
      return 'subscription'
    case 'permission-set':
      return 'permission-set'
    case 'string':
    case 'integer':
    case 'boolean':
    case 'bytes':
    case 'blob':
    case 'cid-link':
    case 'unknown':
    case 'array':
      return 'scalar'
    case 'token':
      return 'token'
  }
}
