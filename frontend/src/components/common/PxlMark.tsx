import { cn } from '@/lib/utils'

export interface PxlMarkProps {
  className?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  animated?: boolean
}

const sizeClasses = {
  xs: 'size-4',
  sm: 'size-7',
  md: 'size-9',
  lg: 'size-16',
  xl: 'size-20',
} as const

/** Decorative cat symbol; the containing lockup supplies the brand name. */
export function PxlMark({ className, size = 'md', animated = false }: PxlMarkProps) {
  return (
    <img
      src="/favicon.svg?v=cat"
      alt=""
      aria-hidden="true"
      draggable={false}
      className={cn(
        'select-none shrink-0 object-contain',
        sizeClasses[size],
        animated && 'transition-transform duration-200 ease-out hover:scale-105 active:scale-95 motion-reduce:transition-none motion-reduce:transform-none',
        className,
      )}
    />
  )
}
