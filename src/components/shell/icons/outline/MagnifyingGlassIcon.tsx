export function MagnifyingGlassIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  const strokeWidth = props.strokeWidth || '1.5'
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={strokeWidth}
        d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
      />
    </svg>
  )
}
