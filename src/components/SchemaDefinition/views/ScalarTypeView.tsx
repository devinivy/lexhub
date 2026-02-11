import type { LexUserType } from '@atproto/lexicon'
import type { LexProperty } from '../utils/types'
import { compactConstraints, constraint, join } from '../utils/constraints'
import { getTypeString } from '../TypeDisplay'

interface ScalarProperty {
  name: string
  value: string
}

function compactProperties(
  ...items: (ScalarProperty | null)[]
): ScalarProperty[] {
  return items.filter((x): x is ScalarProperty => x !== null)
}

function property(
  name: string,
  value: unknown,
  format: (v: never) => string = String,
): ScalarProperty | null {
  if (value === undefined) return null
  return { name, value: format(value as never) }
}

function getScalarProperties(def: LexUserType): ScalarProperty[] {
  switch (def.type) {
    case 'string':
      return compactProperties(
        property('type', def.format ? `string (${def.format})` : 'string'),
        property('default', def.default, JSON.stringify),
        property('const', def.const, JSON.stringify),
        property('enum', def.enum, join),
        property('known values', def.knownValues, join),
        property('minLength', def.minLength),
        property('maxLength', def.maxLength),
        property('minGraphemes', def.minGraphemes),
        property('maxGraphemes', def.maxGraphemes),
      )
    case 'integer':
      return compactProperties(
        property('type', 'integer'),
        property('default', def.default, JSON.stringify),
        property('const', def.const, JSON.stringify),
        property('enum', def.enum, join),
        property('min', def.minimum),
        property('max', def.maximum),
      )
    case 'boolean':
      return compactProperties(
        property('type', 'boolean'),
        property('default', def.default, JSON.stringify),
        property('const', def.const, JSON.stringify),
      )
    case 'bytes':
      return compactProperties(
        property('type', 'bytes'),
        property('minLength', def.minLength),
        property('maxLength', def.maxLength),
      )
    case 'blob':
      return compactProperties(
        property('type', 'blob'),
        property('accept', def.accept, join),
        property('maxSize', def.maxSize),
      )
    case 'array':
      return compactProperties(
        property('type', 'array'),
        property('items', getTypeString(def.items)),
        property('minLength', def.minLength),
        property('maxLength', def.maxLength),
      )
    case 'cid-link':
      return compactProperties(property('type', 'cid-link'))
    case 'unknown':
      return compactProperties(property('type', 'unknown'))
    default:
      return compactProperties(property('type', def.type))
  }
}

export function ScalarTypeView({ def }: { def: LexUserType }) {
  const properties = getScalarProperties(def)

  if (properties.length === 0) {
    return (
      <div className="mt-4 p-4 text-[var(--color-text-muted)] text-sm italic">
        No additional type information available.
      </div>
    )
  }

  return (
    <table className="w-full mt-4 border-separate border-spacing-0 text-sm">
      <thead>
        <tr>
          <th className="px-3 py-2 text-left text-xs font-medium text-[var(--color-text-secondary)] uppercase bg-[var(--color-background-subtle)] whitespace-nowrap first:rounded-l last:rounded-r">Property</th>
          <th className="px-3 py-2 text-left text-xs font-medium text-[var(--color-text-secondary)] uppercase bg-[var(--color-background-subtle)] whitespace-nowrap first:rounded-l last:rounded-r">Value</th>
        </tr>
      </thead>
      <tbody>
        {properties.map((prop) => (
          <tr key={prop.name} className="last:[&_td]:border-b-0">
            <td className="p-2 align-top border-b border-[var(--color-border)]/50 w-1/5 whitespace-nowrap">
              <span className="text-sm">{prop.name}</span>
            </td>
            <td className="p-2 align-top border-b border-[var(--color-border)]/50">
              <span className="text-xs text-[var(--color-text-secondary)]">{prop.value}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
