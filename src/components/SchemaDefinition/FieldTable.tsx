import type { FieldInfo } from './utils/types'
import { TypeDisplay } from './TypeDisplay'

interface FieldTableProps {
  fields: FieldInfo[]
}

export function FieldTable({ fields }: FieldTableProps) {
  return (
    <div className="w-full min-w-0 overflow-x-auto">
      <table className="w-full mt-4 border-separate border-spacing-0 text-sm">
        <thead>
          <tr>
            <th className="px-3 py-2 text-left text-xs font-medium text-[var(--color-text-secondary)] uppercase bg-[var(--color-background-subtle)] whitespace-nowrap first:rounded-l last:rounded-r">Name</th>
            <th className="px-3 py-2 text-left text-xs font-medium text-[var(--color-text-secondary)] uppercase bg-[var(--color-background-subtle)] whitespace-nowrap first:rounded-l last:rounded-r">Type</th>
            <th className="px-3 py-2 text-left text-xs font-medium text-[var(--color-text-secondary)] uppercase bg-[var(--color-background-subtle)] whitespace-nowrap first:rounded-l last:rounded-r">Details</th>
          </tr>
        </thead>
        <tbody>
          {fields.map((field) => (
            <tr key={field.name} className="last:[&_td]:border-b-0">
              <td className="p-2 align-top border-b border-[var(--color-border)]/50 w-1/5 whitespace-nowrap">
                <span className="text-sm">
                  {field.name}
                  {field.required && (
                    <span className="font-medium ml-1 align-top">*</span>
                  )}
                </span>
                {field.nullable && (
                  <span className="inline-block ml-2 text-xs font-medium text-[var(--color-text-muted)] uppercase">nullable</span>
                )}
              </td>
              <td className="p-2 align-top border-b border-[var(--color-border)]/50 w-1/5 whitespace-nowrap">
                <span className="text-xs text-[var(--color-text-secondary)]">
                  <TypeDisplay prop={field.prop} />
                </span>
              </td>
              <td className="p-2 align-top border-b border-[var(--color-border)]/50">
                {field.description && (
                  <p className="text-[var(--color-text-secondary)] text-xs leading-normal">{field.description}</p>
                )}
                {field.constraints.length > 0 && (
                  <ul className="list-none p-0 m-0 [&:not(:first-child)]:mt-2">
                    {field.constraints.map((c, i) => (
                      <li key={i} className="text-xs text-[var(--color-text-secondary)]">
                        {c.label}: {c.value}
                      </li>
                    ))}
                  </ul>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

interface FieldSectionProps {
  title: string
  fields: FieldInfo[]
}

export function FieldSection({ title, fields }: FieldSectionProps) {
  if (fields.length === 0) return null

  return (
    <section className="flex flex-col [&_.mt-4]:mt-0">
      <h4 className="text-xs font-medium text-[var(--color-text-secondary)] uppercase tracking-wider mb-2">{title}</h4>
      <FieldTable fields={fields} />
    </section>
  )
}
