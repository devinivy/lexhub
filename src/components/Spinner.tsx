import clsx from '@/util/clsx'

interface SpinnerProps {
  size?: number
  className?: string
}

export default function Spinner({ size = 16, className }: SpinnerProps) {
  return (
    <span
      className={clsx('inline-block border-2 border-transparent border-t-current rounded-full animate-spin', className)}
      style={{ width: size, height: size }}
      aria-label="Loading"
    />
  )
}
