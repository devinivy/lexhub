import Link from 'next/link'
import type { LexPermission, LexPermissionSet } from '@atproto/lexicon'

function getPermissionStringArray(perm: LexPermission, key: string): string[] {
  const value = perm[key]
  if (Array.isArray(value)) {
    return value.filter((v): v is string => typeof v === 'string')
  }
  return []
}

function getRepoPermissionInfo(perm: LexPermission): {
  collections: string[]
  actions: string[]
} {
  const actions = getPermissionStringArray(perm, 'action')
  return {
    collections: getPermissionStringArray(perm, 'collection'),
    // Per spec: if no actions specified, all operations are allowed
    actions: actions.length > 0 ? actions : ['create', 'update', 'delete'],
  }
}

function getRpcPermissionInfo(perm: LexPermission): {
  methods: string[]
  audience: string
} {
  const inheritAud = perm['inheritAud']
  const aud = perm['aud']

  let audience: string
  if (inheritAud === true) {
    audience = 'inherit'
  } else if (typeof aud === 'string') {
    audience = aud
  } else {
    audience = 'unspecified'
  }

  return {
    methods: getPermissionStringArray(perm, 'lxm'),
    audience,
  }
}

export function PermissionSetTypeView({ def }: { def: LexPermissionSet }) {
  const repoPermissions = def.permissions.filter((p) => p.resource === 'repo')
  const rpcPermissions = def.permissions.filter((p) => p.resource === 'rpc')

  return (
    <div className="flex flex-col gap-6 mt-4">
      {def.title && (
        <div>
          <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">{def.title}</h3>
          {def.detail && (
            <p className="text-sm text-[var(--color-text-secondary)]">{def.detail}</p>
          )}
        </div>
      )}

      {repoPermissions.length > 0 && (
        <section className="flex flex-col">
          <h4 className="text-xs font-medium text-[var(--color-text-secondary)] uppercase tracking-wider mb-2">Repo Collections</h4>
          {repoPermissions.map((p, i) => {
            const { collections, actions } = getRepoPermissionInfo(p)
            return (
              <div key={i}>
                <p className="mb-2 text-sm text-[var(--color-text-secondary)]">
                  Actions: {actions.join(', ')}
                </p>
                <ul className="list-none p-0 m-0 overflow-x-auto">
                  {collections.map((col, j) => (
                    <li key={`${i}-${j}`} className="text-sm font-mono whitespace-nowrap">
                      <Link href={`/${col}`} className="text-[var(--color-primary)] no-underline hover:underline">
                        {col}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </section>
      )}

      {rpcPermissions.length > 0 && (
        <section className="flex flex-col">
          <h4 className="text-xs font-medium text-[var(--color-text-secondary)] uppercase tracking-wider mb-2">RPC Methods</h4>
          {rpcPermissions.map((p, i) => {
            const { methods, audience } = getRpcPermissionInfo(p)
            return (
              <div key={i}>
                <p className="mb-2 text-sm text-[var(--color-text-secondary)]">Audience: {audience}</p>
                <ul className="list-none p-0 m-0 overflow-x-auto">
                  {methods.map((method, j) => (
                    <li key={`${i}-${j}`} className="text-sm font-mono whitespace-nowrap">
                      <Link href={`/${method}`} className="text-[var(--color-primary)] no-underline hover:underline">
                        {method}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </section>
      )}

      {def.permissions.length === 0 && (
        <div className="mt-4 p-4 text-[var(--color-text-muted)] text-sm italic">No permissions defined.</div>
      )}
    </div>
  )
}
