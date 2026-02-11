import type { LexObject, LexRecord } from '@atproto/lexicon'
import { FieldTable } from '../FieldTable'
import { extractObjectFields } from '../utils/fields'

type ObjectDef = LexObject | LexRecord

export function ObjectTypeView({ def }: { def: ObjectDef }) {
  const fields =
    def.type === 'record'
      ? extractObjectFields(
          def.record.properties,
          def.record.required,
          def.record.nullable,
        )
      : extractObjectFields(def.properties, def.required, def.nullable)

  if (fields.length === 0) {
    return (
      <div className="mt-4 p-4 text-[var(--color-text-muted)] text-sm italic">
        No data fields available for this type.
      </div>
    )
  }

  return <FieldTable fields={fields} />
}
